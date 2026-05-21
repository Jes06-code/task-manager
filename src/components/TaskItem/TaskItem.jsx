import './TaskItem.css'

function getItemClassName(completed, isEditing) {
  return [
    'task-item',
    completed && 'task-item--completed',
    isEditing && 'task-item--editing',
  ]
    .filter(Boolean)
    .join(' ')
}

function TaskItem({ task, isEditing, onToggle, onEdit, onDelete }) {
  const checkboxId = `task-${task.id}`

  return (
    <li className={getItemClassName(task.completed, isEditing)}>
      <div className="task-item__main">
        <input
          id={checkboxId}
          type="checkbox"
          className="task-item__checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          disabled={isEditing}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
        />
        <label
          htmlFor={checkboxId}
          className={
            task.completed
              ? 'task-item__title task-item__title--done'
              : 'task-item__title'
          }
        >
          {task.title}
        </label>
      </div>
      <div className="task-item__actions">
        <button
          type="button"
          className="task-item__btn task-item__btn--edit btn-secondary"
          onClick={() => onEdit(task.id)}
          disabled={isEditing}
          aria-label={`Edit task: ${task.title}`}
        >
          Edit
        </button>
        <button
          type="button"
          className="task-item__btn task-item__btn--delete btn-secondary"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task: ${task.title}`}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TaskItem
