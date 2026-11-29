const REPO = "https://github.com/Yassimba/loom";

type OutputUnlessFailed = string | undefined;
export type Run = (argv: string[]) => Promise<OutputUnlessFailed>;

export async function updateAvailable(installedCommitPrefix: string | undefined, run: Run): Promise<boolean> {
  const latest = (await run(["git", "ls-remote", REPO, "refs/heads/main"]))?.match(/^[0-9a-f]{40}/)?.[0];
  return !!installedCommitPrefix && !!latest && !latest.startsWith(installedCommitPrefix);
}
