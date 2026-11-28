import { spawn } from "node:child_process";

export interface Task {
  id: string;
  command: string;
  args: string[];
  cwd: string;
}

export interface TaskResult {
  taskId: string;
  exitCode: number | null;
  signal: NodeJS.Signals | null;
  durationMs: number;
  stdout: string;
  stderr: string;
}

export type TaskOutcome =
  | {
      status: "completed";
      result: TaskResult;
    }
  | {
      status: "error";
      taskId: string;
      error: string;
    };

export async function executeTask(task: Task): Promise<TaskResult> {
  return new Promise((resolve, reject) => {
    const cp = spawn(task.command, task.args, { cwd: task.cwd });
    const start = performance.now();
    let stdout = "";
    let stderr = "";

    cp.stdout.setEncoding("utf8");

    cp.stdout.on("data", (chunk: string) => {
      stdout += chunk;
    });

    cp.stderr.on("data", (chunk: string) => {
      stderr += chunk;
    });

    cp.on("close", (code, signal) => {
      const end = performance.now();
      resolve({
        taskId: task.id,
        exitCode: code,
        signal,
        durationMs: Math.floor(end - start),
        stdout,
        stderr,
      });
    });

    cp.on("error", (err) => {
      reject(err);
    });
  });
}
