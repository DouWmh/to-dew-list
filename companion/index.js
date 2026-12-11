// Companion: reads the task list typed in the settings page and sends it to the watch.
import * as messaging from "messaging";
import { settingsStorage } from "settings";
import { me as companion } from "companion";

const SETTINGS_KEY = "taskItems";
const MAX_TASKS = 100;

// The settings TextInput stores its value as JSON, usually {"name": "..."}.
function readTitles() {
  const raw = settingsStorage.getItem(SETTINGS_KEY);
  if (!raw) return [];
  let text = raw;
  try {
    const value = JSON.parse(raw);
    text = typeof value === "string" ? value : (value && value.name) || "";
  } catch (e) {
    // Not JSON: use the raw string.
  }
  return text
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .slice(0, MAX_TASKS);
}

function sendTasks() {
  if (messaging.peerSocket.readyState !== messaging.peerSocket.OPEN) {
    console.log("Peer socket not open, tasks will be sent on next connection");
    return;
  }
  let titles = readTitles();
  let message = { type: "todo-list", titles: titles };
  // A single message is limited in size: drop tasks from the end until it fits.
  while (
    titles.length > 0 &&
    JSON.stringify(message).length > messaging.peerSocket.MAX_MESSAGE_SIZE
  ) {
    titles = titles.slice(0, -1);
    message = { type: "todo-list", titles: titles };
  }
  messaging.peerSocket.send(message);
}

messaging.peerSocket.addEventListener("open", sendTasks);

messaging.peerSocket.addEventListener("error", (err) => {
  console.log("Companion socket error: " + err.code + " - " + err.message);
});

settingsStorage.addEventListener("change", (evt) => {
  if (evt.key === SETTINGS_KEY) sendTasks();
});

if (companion.launchReasons.settingsChanged) {
  sendTasks();
}
