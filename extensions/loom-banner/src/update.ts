const REPO = "https://github.com/Yassimba/loom";

/** Runs a command and resolves its output, or undefined when it fails. */
export type Run = (argv: string[]) => Promise<string | undefined>;

/**
 * Whether `main` holds a commit this install lacks. `installed` is the commit
 * Loom was installed at, whole or cut short. A checkout that already holds the
 * newest commit is at or ahead of it, so it has no update.
 */
export async function updateAvailable(installed: string | undefined, run: Run): Promise<boolean> {
  if (!installed) return false;
  const latest = (await run(["git", "ls-remote", REPO, "refs/heads/main"]))?.match(/^[0-9a-f]{40}/)?.[0];
  if (!latest || latest.startsWith(installed.trim())) return false;
  return (await run(["git", "cat-file", "-e", `${latest}^{commit}`])) === undefined;
}
