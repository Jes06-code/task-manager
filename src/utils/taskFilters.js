import { sortTasksByCreated } from './taskHelpers'

export const FILTERS = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed',
}

export const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: 'All' },
  { value: FILTERS.PENDING, label: 'Pending' },
  { value: FILTERS.COMPLETED, label: 'Completed' },
]

export const FILTER_EMPTY_MESSAGES = {
  [FILTERS.PENDING]: {
    title: 'No pending tasks',
    text: 'You have no tasks left to do, or try another filter.',
  },
  [FILTERS.COMPLETED]: {
    title: 'No completed tasks',
    text: 'Complete a task to see it here.',
  },
}

export function getTaskCounts(tasks) {
  let completed = 0
  for (const task of tasks) {
    if (task.completed) completed += 1
  }
  return {
    total: tasks.length,
    pending: tasks.length - completed,
    completed,
  }
}

export function filterTasks(tasks, filter) {
  switch (filter) {
    case FILTERS.PENDING:
      return tasks.filter((task) => !task.completed)
    case FILTERS.COMPLETED:
      return tasks.filter((task) => task.completed)
    default:
      return tasks
  }
}

export function getDisplayedTasks(tasks, filter) {
  return filterTasks(sortTasksByCreated(tasks), filter)
}

export function clearCompletedFromList(tasks) {
  return tasks.filter((task) => !task.completed)
}

export function getFilterEmptyMessage(filter) {
  return (
    FILTER_EMPTY_MESSAGES[filter] ?? {
      title: 'No tasks match this filter',
      text: 'Try a different filter above.',
    }
  )
}
