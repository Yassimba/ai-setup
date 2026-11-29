import { spawn } from "node:child_process";

// A POSIX process group can outlive its leader, so the group is killed even after the worker
// exits. taskkill needs a live pid, so Windows kills only a worker that still runs.
export const killGroup = (pid: number, running: boolean) =>
  new Promise<void>((resolve) => {
    if (process.platform === "win32") {
      if (!running) return resolve();
      spawn("taskkill", ["/pid", String(pid), "/t", "/f"], { stdio: "ignore" })
        .on("error", () => resolve())
        .on("exit", () => resolve());
      return;
    }
    try {
      process.kill(-pid, "SIGKILL");
    } catch {}
    resolve();
  });
