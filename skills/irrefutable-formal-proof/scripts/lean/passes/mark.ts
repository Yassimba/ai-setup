import {
  append,
  type Block,
  byId,
  type Decl,
  type Doubt,
  doubtKey,
  type DoubtKind,
  type Event,
  type Facts,
  type GoalId,
  hasSubtreeMark,
  isNativeAxiom,
  isStandardAxiom,
  type Message,
  type Place,
  type ProofTree,
  type RootBlock,
  type Script,
  spanContainsPlace,
  spanSize,
  type Step,
  type StepId,
  targetErrors,
  type Trust,
} from "../ir.ts";

function innermostStepAt(steps: readonly Step[], at: Place): StepId | undefined {
  let best: Step | undefined;
  let bestSize = Number.MAX_SAFE_INTEGER;
  for (const s of steps) {
    if (!spanContainsPlace(s.span, at)) continue;
    const sz = spanSize(s.span);
    if (sz < bestSize) {
      best = s;
      bestSize = sz;
    }
  }
  return best?.id;
}

const withDescendants = (events: readonly Event[]): Event[] =>
  events.flatMap((ev) => [ev, ...withDescendants(ev.children)]);

const firstLine = (text: string): string => text.split(/\r?\n/)[0].trim();

type TaintEntry = {
  kinds: Set<DoubtKind>;
  keys: Set<string>;
};

function addTaintEntry(
  map: Map<string, TaintEntry>,
  name: string,
  kinds: Iterable<DoubtKind>,
  keys: Iterable<string>,
): void {
  let entry = map.get(name);
  if (!entry) {
    entry = { kinds: new Set<DoubtKind>(), keys: new Set<string>() };
    map.set(name, entry);
  }
  for (const k of kinds) entry.kinds.add(k);
  for (const key of keys) entry.keys.add(key);
}

function buildAllTaint(
  facts: Facts,
  trust: Trust,
  targetDoubtKinds: ReadonlySet<DoubtKind>,
  targetDoubtKeys: ReadonlySet<string>,
): Map<string, TaintEntry> {
  const declByName = new Map(facts.decls.map((d) => [d.name, d]));
  const outsideByName = new Map(facts.outside.map((o) => [o.name, o]));
  const targetUserName = declByName.get(facts.target)?.userName ?? facts.target;

  const taint = new Map<string, TaintEntry>();

  for (const [name, doubts] of trust.below) {
    if (doubts.length === 0) continue;
    addTaintEntry(
      taint,
      name,
      doubts.map((d) => d.kind),
      doubts.map((d) => doubtKey(d)),
    );
  }

  for (const o of facts.outside) {
    const kinds = new Set<DoubtKind>();
    const keys = new Set<string>();
    for (const ax of o.axioms) {
      if (ax === "sorryAx") {
        kinds.add("sorry");
        if (o.name !== "sorryAx") {
          keys.add(doubtKey({ kind: "sorry", in: `${o.name} (${o.home})`, at: undefined }));
        }
      } else if (isStandardAxiom(ax)) continue;
      else if (isNativeAxiom(ax)) {
        kinds.add("native");
        keys.add(doubtKey({ kind: "native", name: ax }));
      } else {
        kinds.add("axiom");
        keys.add(doubtKey({ kind: "axiom", name: ax }));
      }
    }
    if (kinds.size > 0) addTaintEntry(taint, o.name, kinds, keys);
  }

  const directDeclTaint = (d: Decl): TaintEntry => {
    const kinds = new Set<DoubtKind>();
    const keys = new Set<string>();
    const ownerFallback = d.visible || d.isUserDef ? d.userName : targetUserName;
    for (const s of d.sorries) {
      const kind: "error" | "sorry" = s.synthetic ? "error" : "sorry";
      kinds.add(kind);
      keys.add(doubtKey({ kind, in: s.in ?? ownerFallback, at: s.at }));
    }
    if (d.kind === "axiom") {
      if (d.name === "sorryAx") {
        kinds.add("sorry");
      } else if (!isStandardAxiom(d.name)) {
        const kind: "native" | "axiom" = isNativeAxiom(d.name) ? "native" : "axiom";
        kinds.add(kind);
        keys.add(doubtKey({ kind, name: d.name }));
      }
    }
    return { kinds, keys };
  };

  for (const d of facts.decls) {
    if (d.name === facts.target) continue;
    const { kinds, keys } = directDeclTaint(d);
    const seen = new Set<string>([d.name]);
    const queue: { ref: string; fromHasSorries: boolean }[] = d.uses.map((ref) => ({
      ref,
      fromHasSorries: d.sorries.length > 0,
    }));
    while (queue.length > 0) {
      const item = queue.shift()!;
      const ref = item.ref;
      if (ref === "sorryAx" && item.fromHasSorries) continue;
      if (seen.has(ref) || ref === facts.target) continue;
      seen.add(ref);
      const ext = outsideByName.get(ref);
      if (ext) {
        const extTaint = taint.get(ext.name);
        if (extTaint) {
          for (const k of extTaint.kinds) kinds.add(k);
          for (const key of extTaint.keys) keys.add(key);
        }
        continue;
      }
      const sub = declByName.get(ref);
      if (sub) {
        const subTaint = directDeclTaint(sub);
        for (const k of subTaint.kinds) kinds.add(k);
        for (const key of subTaint.keys) keys.add(key);
        const subHasSorries = sub.sorries.length > 0;
        for (const next of sub.uses) {
          if (!seen.has(next)) queue.push({ ref: next, fromHasSorries: subHasSorries });
        }
      }
    }
    if (kinds.size > 0) addTaintEntry(taint, d.name, kinds, keys);
  }

  if (targetDoubtKinds.size > 0) {
    const targetDecl = declByName.get(facts.target);
    if (targetDecl) {
      for (const member of targetDecl.group) {
        if (member !== facts.target && declByName.has(member)) continue;
        addTaintEntry(taint, member, targetDoubtKinds, targetDoubtKeys);
      }
    }
  }

  return taint;
}

type StuckGoal = {
  goalId: GoalId;
  allEvents: readonly Event[];
  stepById: ReadonlyMap<StepId, Step>;
  errors: readonly Message[];
};

function smallestStuckStep(
  input: StuckGoal,
  accepts: (ev: Event, step: Step) => boolean,
): string | undefined {
  let best: Step | undefined;
  for (const ev of input.allEvents) {
    if (ev.assigned.length > 0) continue;
    const step = input.stepById.get(ev.step);
    if (!step || !accepts(ev, step)) continue;
    if (!best || spanSize(step.span) <= spanSize(best.span)) best = step;
  }
  return best?.text;
}

const findMatchingErrorStep = (input: StuckGoal): string | undefined =>
  smallestStuckStep(
    input,
    (ev, step) =>
      ev.before.includes(input.goalId) &&
      input.errors.some((msg) => spanContainsPlace(step.span, msg.at)),
  );

const findUnmatchedFailingStep = (input: StuckGoal): string | undefined =>
  smallestStuckStep(input, (ev) => ev.before[0] === input.goalId) ??
  (input.errors.length > 0 ? firstLine(input.errors[0].text) || undefined : undefined);

export function analyzeProofMarks(input: {
  roots: RootBlock[];
  script: Script;
  tree: ProofTree;
  facts: Facts;
  trust: Trust;
}): { roots: RootBlock[]; unattributedDoubt: boolean } {
  const { roots, script, tree, facts, trust } = input;
  const goalById = byId(script.goals);
  const stepById = byId(script.steps);

  const targetErrorMsgs = targetErrors(facts);
  const targetDoubts = trust.below.get(facts.target) ?? [];
  const targetOwn = trust.own.get(facts.target) ?? [];
  const targetDoubtKinds = new Set<DoubtKind>();
  const targetDoubtKeys = new Set<string>();
  const requiredDoubts: Doubt[] = [];
  for (const d of targetDoubts) {
    targetDoubtKinds.add(d.kind);
    targetDoubtKeys.add(doubtKey(d));
    requiredDoubts.push(d);
  }
  for (const p of trust.paths) {
    targetDoubtKinds.add(p.doubt.kind);
    targetDoubtKeys.add(doubtKey(p.doubt));
    requiredDoubts.push(p.doubt);
  }
  if (targetErrorMsgs.length > 0) targetDoubtKinds.add("error");

  const allTaint = buildAllTaint(facts, trust, targetDoubtKinds, targetDoubtKeys);
  const allEvents = withDescendants(script.events);

  const sorrySteps = new Set<StepId>();
  const errorSteps = new Set<StepId>();
  const stepOwnDoubtKeys = new Map<StepId, string[]>();
  const targetDecl = facts.decls.find((d) => d.name === facts.target);
  if (targetDecl) {
    for (const s of targetDecl.sorries) {
      if (!s.at) continue;
      const sid = innermostStepAt(script.steps, s.at);
      if (sid === undefined) continue;
      if (s.synthetic) errorSteps.add(sid);
      else sorrySteps.add(sid);
      append(
        stepOwnDoubtKeys,
        sid,
        doubtKey({
          kind: s.synthetic ? "error" : "sorry",
          in: s.in ?? targetDecl.userName,
          at: s.at,
        }),
      );
    }
  }
  for (const d of targetOwn) {
    if ((d.kind === "sorry" || d.kind === "error") && d.at) {
      const sid = innermostStepAt(script.steps, d.at);
      if (sid !== undefined) append(stepOwnDoubtKeys, sid, doubtKey(d));
    }
  }
  for (const msg of targetErrorMsgs) {
    const sid = innermostStepAt(script.steps, msg.at);
    if (sid !== undefined) errorSteps.add(sid);
  }

  const directCoveredKeys = new Set<string>();

  const visit = (block: Block): Block => {
    const marks = new Set(block.marks);
    const restsOnKinds = new Set<DoubtKind>(block.restsOnKinds);
    let errorLabel = block.errorLabel;
    const visitedInto = block.into.map(visit);
    const childHasError = visitedInto.some((c) => c.marks.has("error"));

    for (const sid of block.steps) {
      if (sorrySteps.has(sid)) marks.add("sorry");
      if (errorSteps.has(sid) && !childHasError) {
        marks.add("error");
        if (errorLabel === undefined) {
          const step = stepById.get(sid);
          if (step) errorLabel = step.text;
        }
      }
      for (const key of stepOwnDoubtKeys.get(sid) ?? []) directCoveredKeys.add(key);
    }

    const lastGoal = goalById.get(block.last);
    if (block.into.length === 0 && lastGoal) {
      const closedByStep = tree.closes.has(block.last);
      if (!closedByStep) {
        const stuck = { goalId: lastGoal.id, allEvents, stepById, errors: targetErrorMsgs };
        const matchedError = findMatchingErrorStep(stuck);
        if (matchedError !== undefined) {
          marks.add("error");
          errorLabel ??= matchedError;
        } else if (lastGoal.closedBy === "error") {
          marks.add("error");
          errorLabel ??= findUnmatchedFailingStep(stuck);
        } else if (lastGoal.final === "open") {
          marks.add("open");
        } else if (lastGoal.closedBy === "sorry") {
          marks.add("sorry");
        }
      } else {
        if (lastGoal.closedBy === "sorry") marks.add("sorry");
        else if (lastGoal.closedBy === "error") marks.add("error");
      }
    }

    const hasOwnSorryOrError = marks.has("sorry") || marks.has("error");
    for (const sid of block.steps) {
      const step = stepById.get(sid);
      if (!step) continue;
      for (const name of step.names) {
        if (name === "sorryAx" && hasOwnSorryOrError) continue;
        const entry = allTaint.get(name);
        if (entry && entry.kinds.size > 0) {
          marks.add("restsOn");
          for (const k of entry.kinds) restsOnKinds.add(k);
          for (const key of entry.keys) directCoveredKeys.add(key);
        }
      }
    }

    return {
      ...block,
      errorLabel,
      marks,
      restsOnKinds,
      into: visitedInto,
    };
  };

  const directMarked = roots.map(({ root, block }) => ({ root, block: visit(block) }));

  const targetHasError = targetErrorMsgs.length > 0;
  const targetDoubted = trust.paths.length > 0 || targetDoubts.length > 0 || targetHasError;
  const unattributedErrors = targetErrorMsgs.filter(
    (m) => innermostStepAt(script.steps, m.at) === undefined,
  );
  const anyDirectMark = directMarked.some((r) => hasSubtreeMark(r.block));

  const missingDoubt = requiredDoubts.some((d) => !directCoveredKeys.has(doubtKey(d)));
  const unattributedDoubt =
    unattributedErrors.length > 0 ||
    (targetDoubted && !anyDirectMark) ||
    (targetDoubted && script.partial === true) ||
    missingDoubt;

  if (targetDoubted && !anyDirectMark) {
    const firstErrorMsg = unattributedErrors[0] ?? targetErrorMsgs[0];
    const firstError = firstErrorMsg && firstLine(firstErrorMsg.text);
    const outRoots = directMarked.map(({ root, block }) => {
      const marks = new Set(block.marks);
      const restsOnKinds = new Set<DoubtKind>(block.restsOnKinds);
      let errorLabel = block.errorLabel;
      if (targetHasError || targetOwn.some((d) => d.kind === "error")) {
        marks.add("error");
        errorLabel ??= firstError;
      } else if (targetOwn.some((d) => d.kind === "sorry")) {
        marks.add("sorry");
      } else {
        marks.add("restsOn");
        for (const d of targetDoubts) restsOnKinds.add(d.kind);
        if (restsOnKinds.size === 0) {
          for (const p of trust.paths) restsOnKinds.add(p.doubt.kind);
        }
      }
      return {
        root,
        block: {
          ...block,
          marks,
          restsOnKinds,
          errorLabel,
        },
      };
    });
    return { roots: outRoots, unattributedDoubt };
  }

  return { roots: directMarked, unattributedDoubt };
}

export function markBlocks(input: {
  roots: RootBlock[];
  script: Script;
  tree: ProofTree;
  facts: Facts;
  trust: Trust;
}): RootBlock[] {
  return analyzeProofMarks(input).roots;
}
