function* taskGenerator() {
  yield "Clean the house";
  yield "Buy groceries";
  yield "Finish homework";
  yield "Walk the dog";
}

class TaskTracker {
  constructor() {
    this.generator = taskGenerator();
    this.completed = 0;
  }

  nextTask() {
    const task = this.generator.next();
    task.done ? console.log("All tasks completed!") : console.log(`Next task: ${task.value}`);
  }

  markDone() {
    this.completed++;
    console.log(`Completed tasks: ${this.completed}`);
  }
}

const tracker = new TaskTracker();
tracker.nextTask();
tracker.markDone();
tracker.nextTask();
tracker.markDone();
tracker.nextTask();
tracker.nextTask();
tracker.nextTask();