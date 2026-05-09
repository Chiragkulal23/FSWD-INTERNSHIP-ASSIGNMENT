// This is a tiny "model" using an in-memory array.
// In real apps, the model would talk to a database.

let nextId = 3;
const tasks = [
  { id: 1, title: "Refactor to MVC", done: true },
  { id: 2, title: "Keep code simple", done: false },
];

export function getAll() {
  return tasks;
}

export function getById(id) {
  return tasks.find((t) => t.id === id);
}

export function create({ title, done }) {
  const task = { id: nextId++, title, done };
  tasks.push(task);
  return task;
}

export function update(id, updates) {
  const task = getById(id);
  if (!task) return null;

  const { title, done } = updates;
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = Boolean(done);
  return task;
}

export function remove(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  return tasks.splice(index, 1)[0];
}

