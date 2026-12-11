// Task storage on the watch: a list of { title, done } kept in /private/data.
import * as fs from "fs";

const TASKS_FILE = "tasks.json";

export function loadTasks() {
  try {
    if (fs.existsSync(TASKS_FILE)) {
      const data = fs.readFileSync(TASKS_FILE, "json");
      if (data && data.tasks instanceof Array) return data.tasks;
    }
  } catch (e) {
    console.log("Could not read tasks: " + e);
  }
  return [];
}

export function saveTasks(tasks) {
  try {
    fs.writeFileSync(TASKS_FILE, { tasks: tasks }, "json");
  } catch (e) {
    console.log("Could not save tasks: " + e);
  }
}

// Builds the new list from the titles sent by the phone, keeping the
// done state of tasks that were already on the watch.
export function mergeTasks(current, titles) {
  const doneByTitle = {};
  current.forEach((task) => {
    doneByTitle[task.title] = task.done;
  });
  return titles.map((title) => ({
    title: title,
    done: doneByTitle[title] === true,
  }));
}
