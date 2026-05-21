import { createTask, isValidTaskTitle } from './taskModel'

export function findTaskById(tasks, id) {
  return tasks.find((task) => task.id === id)
}

export function addTaskToList(tasks, title) {
  if (!isValidTaskTitle(title)) return tasks
  return [...tasks, createTask(title)]
}

export function updateTaskInList(tasks, id, title) {
  if (!isValidTaskTitle(title)) return tasks
  const trimmed = title.trim()
  return tasks.map((task) =>
    task.id === id ? { ...task, title: trimmed } : task,
  )
}

export function deleteTaskFromList(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}

export function toggleTaskInList(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  )
}

export function sortTasksByCreated(tasks) {
  return [...tasks].sort((a, b) => (a.createdAt ?? 0) - (b.createdAt ?? 0))
}
