# To Dew List

A to-do list app for Fitbit smartwatches (Versa 3, Sense), built with the Fitbit SDK 6.1.

You type your tasks in the app's settings on your phone; they are sent to the watch, where you tap a task to check or uncheck it.

## Features

- Scrollable list of tasks, with alternating row colors
- Tap a task to mark it done (✔) or not done (-)
- Tasks typed in the phone settings (comma-separated) are synced to the watch
- Task list and done states are saved on the watch and survive restarts
- When the phone sends a new list, tasks already on the watch keep their done state

## Project structure

```
app/          Watch app: task list UI (app/index.js) and storage (app/tasks.js)
companion/    Phone side: reads the settings and sends tasks to the watch
settings/     Settings page shown in the Fitbit mobile app
resources/    Views (index.view, widget.defs), styles and icon
```

The list uses the SDK's virtual tile list, which handles scrolling and recycles a small pool of rows.

## Getting started

```bash
npm install
npm run build
```

To run it on the simulator or a watch, start the Fitbit shell and install from there:

```bash
npm run debug
# then, in the fitbit$ shell:
build-and-install
```

## Message format (companion to watch)

```js
{ type: "todo-list", titles: ["Buy milk", "Walk the dog"] }
```

A single message is limited in size, so a very long list is cut from the end to fit.
