import type { Task } from "./executor.js";
import { scheduleTasks } from "./scheduler.js";

const createTask = (id: string, duration: number, exitCode = 0): Task => ({
  id,
  command: "bash",
  args: [
    "-c",
    `echo "Started ${id} at $(date +%T)";
     sleep ${duration};
     echo "Finished ${id} at $(date +%T)";
     exit ${exitCode}`,
  ],
  cwd: process.cwd(),
});

const tasks: Task[] = [
  createTask("A", 4),
  createTask("B", 2),
  createTask("C", 3),
  createTask("D", 1, 42),
  createTask("E", 4),
  createTask("F", 2),
];

const start = performance.now();

try {
  const results = await scheduleTasks(tasks, {
    concurrency: 2,
  });

  console.table(
    results.map((outcome) => {
      if (outcome.status === "error") {
        return {
          id: outcome.taskId,
          status: "ERROR",
          exitCode: null,
          durationMs: null,
        };
      }

      const { taskId, exitCode, durationMs } = outcome.result;
      return {
        id: taskId,
        status: exitCode === 0 ? "SUCCESS" : "FAILED",
        exitCode,
        durationMs,
      };
    }),
  );

  for (const outcome of results) {
    if (outcome.status === "completed") {
      console.log(outcome.result.stdout.trim());
    }
  }
} catch (error) {
  console.error("Scheduler failed:", error);
  process.exitCode = 1;
} finally {
  console.log(
    `Total duration: ${((performance.now() - start) / 1000).toFixed(2)}s`,
  );
}
