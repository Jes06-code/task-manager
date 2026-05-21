import { isValidTaskTitle } from '../../utils/taskModel'
import './TaskForm.css'

function TaskForm({ value, onChange, onSubmit, editingId, onCancelEdit }) {
  const isEditing = Boolean(editingId)
  const canSubmit = isValidTaskTitle(value)

  function handleSubmit(event) {
    event.preventDefault()
    if (!canSubmit) return
    onSubmit(value)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <input
          id="task-input"
          type="text"
          className="task-form__input"
          placeholder={
            isEditing ? 'Edit your task...' : 'Add a new task... (Enter to add)'
          }
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={isEditing ? 'Edit task' : 'New task'}
        />
        <button
          type="submit"
          className="task-form__submit"
          disabled={!canSubmit}
        >
          {isEditing ? 'Save' : 'Add'}
        </button>
      </div>
      {isEditing && (
        <button
          type="button"
          className="task-form__cancel btn-secondary"
          onClick={onCancelEdit}
        >
          Cancel
        </button>
      )}
    </form>
  )
}

export default TaskForm
