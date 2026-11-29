import {
  type Block,
  byId,
  type Drawn,
  type FoldedEntry,
  type Goal,
  type GoalId,
  hasSubtreeMark,
  hypSig,
  newAssumptions,
  type RootBlock,
  type RootDrawn,
  type Script,
} from "../ir.ts";

export function foldSiblings(input: { roots: RootBlock[]; script: Script }): RootDrawn[] {
  const { roots, script } = input;
  const goalById = byId(script.goals);
  const stepById = byId(script.steps);

  const lastGoalOf = (block: { entry: GoalId; last: GoalId }): Goal | undefined =>
    goalById.get(block.last) ?? goalById.get(block.entry);

  const goalSig = (block: Drawn, parentLastGoal: Goal | undefined): string => {
    const entryGoal = goalById.get(block.entry);
    if (!entryGoal) return "";
    const lastGoal = goalById.get(block.last);
    const midAdded =
      lastGoal && lastGoal.id !== entryGoal.id
        ? newAssumptions(lastGoal, entryGoal, script.hyps)
        : [];
    const added = [
      ...newAssumptions(entryGoal, parentLastGoal, script.hyps).map(
        (h) => `e:${h.name}:${hypSig(h)}`,
      ),
      ...midAdded.map((h) => `m:${h.name}:${hypSig(h)}`),
    ];
    return `${entryGoal.target}\0${added.join("\n")}`;
  };

  const stepSignature = (block: Drawn): string =>
    block.steps
      .map((sid) => {
        const text = stepById.get(sid)?.text ?? `#${sid}`;
        const inl = block.inlined.get(sid);
        return inl && inl.length > 0 ? `${text}[${inl.join(";")}]` : text;
      })
      .join("\n");

  const subtreeSignature = (block: Drawn): string => {
    const childSigs = block.into.map((c) => `${c.times}:${subtreeSignature(c)}`).join(",");
    return `${stepSignature(block)}|${block.errorLabel ?? ""}|(${childSigs})`;
  };

  const subtreeGoalSig = (block: Drawn, parentLastGoal: Goal | undefined): string => {
    const ownLast = lastGoalOf(block);
    const childSigs = block.into.map((c) => subtreeGoalSig(c, ownLast)).join(",");
    return `${goalSig(block, parentLastGoal)}|(${childSigs})`;
  };

  const hasErrorInSubtree = (block: Drawn): boolean =>
    block.errorLabel !== undefined || block.into.some(hasErrorInSubtree);

  const absorb = (target: Drawn, extra: Drawn, differentGoals: boolean): void => {
    if (differentGoals || extra.differentGoals) target.differentGoals = true;
    for (const tag of extra.tags) {
      if (!target.tags.includes(tag)) target.tags.push(tag);
    }
    for (const entry of extra.foldedEntries) target.foldedEntries.push(entry);
    const targetLast = lastGoalOf(target);
    const extraLast = lastGoalOf(extra);
    for (let i = 0; i < target.into.length && i < extra.into.length; i++) {
      const targetChild = target.into[i];
      const extraChild = extra.into[i];
      absorb(
        targetChild,
        extraChild,
        goalSig(targetChild, targetLast) !== goalSig(extraChild, extraLast),
      );
    }
  };

  const mergeInto = (target: Drawn, extra: Drawn, differentGoals: boolean): void => {
    target.times += extra.times;
    absorb(target, extra, differentGoals);
  };

  const convert = (block: Block): Drawn => {
    const parentLastGoal = lastGoalOf(block);
    const rawChildren = block.into.map(convert);

    type ChildItem = {
      drawn: Drawn;
      foldable: boolean;
      tacticSig: string;
      goalSig: string;
    };

    const items: ChildItem[] = rawChildren.map((drawn) => {
      const foldable = !hasSubtreeMark(drawn) && !hasErrorInSubtree(drawn);
      return {
        drawn,
        foldable,
        tacticSig: foldable ? subtreeSignature(drawn) : "",
        goalSig: foldable ? subtreeGoalSig(drawn, parentLastGoal) : "",
      };
    });

    const exactMerged: ChildItem[] = [];
    const byExact = new Map<string, ChildItem>();
    for (const item of items) {
      if (!item.foldable) {
        exactMerged.push(item);
        continue;
      }
      const key = `${item.tacticSig}\u0001${item.goalSig}`;
      const existing = byExact.get(key);
      if (existing) {
        mergeInto(existing.drawn, item.drawn, false);
      } else {
        byExact.set(key, item);
        exactMerged.push(item);
      }
    }

    const tacticGroupCounts = new Map<string, number>();
    for (const item of exactMerged) {
      if (!item.foldable) continue;
      tacticGroupCounts.set(
        item.tacticSig,
        (tacticGroupCounts.get(item.tacticSig) ?? 0) + item.drawn.times,
      );
    }

    const merged: Drawn[] = [];
    const byTactic = new Map<string, Drawn>();
    for (const item of exactMerged) {
      if (!item.foldable || (tacticGroupCounts.get(item.tacticSig) ?? 0) < 3) {
        merged.push(item.drawn);
        continue;
      }
      const existing = byTactic.get(item.tacticSig);
      if (existing) {
        mergeInto(existing, item.drawn, true);
      } else {
        byTactic.set(item.tacticSig, item.drawn);
        merged.push(item.drawn);
      }
    }

    const tag = goalById.get(block.entry)?.tag;
    const ownEntry: FoldedEntry = {
      entry: block.entry,
      last: block.last,
      tag,
      steps: [...block.steps],
      inlined: new Map(block.inlined),
      errorLabel: block.errorLabel,
    };

    return {
      ...block,
      into: merged,
      times: 1,
      tags: tag ? [tag] : [],
      differentGoals: false,
      foldedEntries: [ownEntry],
      hidden: undefined,
    };
  };

  return roots.map(({ root, block }) => ({ root, block: convert(block) }));
}
