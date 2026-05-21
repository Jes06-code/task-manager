import { getFilterEmptyMessage } from '../../utils/taskFilters'
import TaskItem from '../TaskItem/TaskItem'
import './TaskList.css'

function EmptyState({ title, text, showIcon = false, isFiltered = false }) {
  return (
    <div
      className={`task-list__empty ${isFiltered ? 'task-list__empty--filtered' : ''}`}
      role="status"
    >
      {showIcon && <div className="task-list__empty-icon" aria-hidden="true" />}
      <p className="task-list__empty-title">{title}</p>
      <p className="task-list__empty-text">{text}</p>
    </div>
  )
}

function TaskList({
  tasks,
  totalCount,
  filter,
  editingId,
  onToggle,
  onEdit,
  onDelete,
}) {
  if (totalCount === 0) {
    return (
      <EmptyState
        showIcon
        title="No tasks yet"
        text="Add your first task using the form above."
      />
    )
  }

  if (tasks.length === 0) {
    const { title, text } = getFilterEmptyMessage(filter)
    return <EmptyState title={title} text={text} isFiltered />
  }

  return (
    <section className="task-list" aria-label="Task list">
      <ul className="task-list__items">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            isEditing={editingId === task.id}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  )
}

export default TaskList
