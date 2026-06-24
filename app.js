const path = require("path");
const taskManager = require("./taskManager");
const fileHandler = require("./fileHandler");

const filePath = path.join(__dirname, "tasks.json");

// Load existing tasks
let tasks = fileHandler.loadTasks(filePath);

// Add new tasks
taskManager.addTask(tasks, "wash dishes");
taskManager.addTask(tasks, "prep vegetables");

// List all tasks
taskManager.listTasks(tasks);

// Save updated tasks
fileHandler.saveTasks(filePath, tasks);