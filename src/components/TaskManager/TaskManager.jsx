import { useMemo, useState } from 'react'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { confirmAction } from '../../utils/confirmAction'
import { isValidTaskTitle } from '../../utils/taskModel'
import {
  FILTERS,
  clearCompletedFromList,
  getDisplayedTasks,
  getTaskCounts,
} from '../../utils/taskFilters'
import {
  addTaskToList,
  deleteTaskFromList,
  findTaskById,
  toggleTaskInList,
  updateTaskInList,
} from '../../utils/taskHelpers'
import TaskForm from '../TaskForm/TaskForm'
import TaskList from '../TaskList/TaskList'
import TaskToolbar from '../TaskToolbar/TaskToolbar'
import './TaskManager.css'

function TaskManager() {
  const [tasks, setTasks] = useLocalStorage()
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState(FILTERS.ALL)

  const counts = useMemo(() => getTaskCounts(tasks), [tasks])
  const displayedTasks = useMemo(
    () => getDisplayedTasks(tasks, filter),
    [tasks, filter],
  )

  function resetForm() {
    setEditingId(null)
    setInputValue('')
  }

  function handleSubmit(title) {
    if (!isValidTaskTitle(title)) return

    if (editingId) {
      setTasks((prev) => updateTaskInList(prev, editingId, title))
    } else {
      setTasks((prev) => addTaskToList(prev, title))
    }
    resetForm()
  }

  function handleToggle(id) {
    setTasks((prev) => toggleTaskInList(prev, id))
  }

  function handleEdit(id) {
    const task = findTaskById(tasks, id)
    if (!task) return
    setEditingId(id)
    setInputValue(task.title)
  }

  function handleDelete(id) {
    const task = findTaskById(tasks, id)
    if (!task) return

    const confirmed = confirmAction(`Delete "${task.title}"?`)
    if (!confirmed) return

    setTasks((prev) => deleteTaskFromList(prev, id))
    if (editingId === id) resetForm()
  }

  function handleClearCompleted() {
    const { completed } = counts
    if (completed === 0) return

    const confirmed = confirmAction(
      `Clear ${completed} completed task${completed === 1 ? '' : 's'}?`,
    )
    if (!confirmed) return

    setTasks((prev) => clearCompletedFromList(prev))
  }

  return (
    <section className="task-manager">
      <TaskForm
        value={inputValue}
        onChange={setInputValue}
        onSubmit={handleSubmit}
        editingId={editingId}
        onCancelEdit={resetForm}
      />
      {counts.total > 0 && (
        <TaskToolbar
          counts={counts}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={handleClearCompleted}
        />
      )}
      <TaskList
        tasks={displayedTasks}
        totalCount={counts.total}
        filter={filter}
        editingId={editingId}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </section>
  )
}

export default TaskManager
