import document from "document";
import * as messaging from "messaging";
import { loadTasks, saveTasks, mergeTasks } from "./tasks";

const COLORS = [
  "blue",
  "red",
  "green",
  "purple",
  "orange",
  "turquoise",
  "brown",
  "pink",
];

const list = document.getElementById("taskList");
const emptyLines = [
  document.getElementById("empty"),
  document.getElementById("empty2"),
];

let tasks = loadTasks();

function label(task) {
  return `${task.done ? "✔" : "-"} ${task.title}`;
}

list.delegate = {
  getTileInfo: (index) => ({ type: "task-pool", index: index }),
  configureTile: (tile, info) => {
    if (info.type !== "task-pool") return;
    const task = tasks[info.index];
    if (!task) return;

    const text = tile.getElementById("text");
    tile.getElementById("bg").style.fill = COLORS[info.index % COLORS.length];
    text.text = label(task);

    // Tiles are recycled while scrolling: the handler is reassigned each time
    // a tile is configured, so it always points at the task it shows.
    tile.getElementById("touch").onclick = () => {
      task.done = !task.done;
      text.text = label(task);
      saveTasks(tasks);
    };
  },
};

function render() {
  // length must be set after the delegate.
  list.length = tasks.length;
  list.redraw();
  const emptyDisplay = tasks.length === 0 ? "inline" : "none";
  emptyLines.forEach((el) => {
    el.style.display = emptyDisplay;
  });
}

messaging.peerSocket.addEventListener("message", (evt) => {
  const data = evt.data;
  if (!data || data.type !== "todo-list" || !(data.titles instanceof Array)) {
    return;
  }
  tasks = mergeTasks(tasks, data.titles);
  saveTasks(tasks);
  render();
});

render();
