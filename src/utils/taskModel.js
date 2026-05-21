/**
 * Task data model
 *
 * Each task stored in state / localStorage looks like:
 * {
 *   id: string,
 *   title: string,
 *   completed: boolean,
 *   createdAt: number
 * }
 */

export function createTask(title) {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    completed: false,
    createdAt: Date.now(),
  }
}

export function isValidTaskTitle(title) {
  return title.trim().length > 0
}
