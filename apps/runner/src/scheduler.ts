import { executeTask, type Task, type TaskOutcome } from "./executor.js";

export interface SchedulerOptions {
  concurrency: number;
}

export async function scheduleTasks(
  tasks: Task[],
  options: SchedulerOptions,
): Promise<TaskOutcome[]> {
  if (!Number.isInteger(options.concurrency) || options.concurrency < 1) {
    throw new Error("Concurrency must be a positive number");
  }

  const concurrency = Math.min(options.concurrency, tasks.length);

  const outcomes: TaskOutcome[] = [];
  const executors: Promise<void>[] = [];
  let nextIndex = 0;

  async function executor() {
    while (nextIndex < tasks.length) {
      const currentIndex = nextIndex++;
      const task = tasks[currentIndex];
      try {
        const result = await executeTask(task);
        outcomes[currentIndex] = { status: "completed", result };
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        outcomes[currentIndex] = { status: "error", taskId: task.id, error: message };
        console.error(`Failed to execute task ${task.id}: ${message}`);
      }
    }
  }

  for (let i = 0; i < concurrency; i++) {
    executors.push(executor());
  }

  await Promise.all(executors);

  return outcomes;
}
