import { FILTER_OPTIONS } from '../../utils/taskFilters'
import './TaskToolbar.css'

function TaskToolbar({ counts, filter, onFilterChange, onClearCompleted }) {
  const { total, pending, completed } = counts
  const taskLabel = total === 1 ? 'task' : 'tasks'

  return (
    <div className="task-toolbar">
      <p className="task-toolbar__counter" aria-live="polite">
        <span className="task-toolbar__counter-total">{total}</span>
        {` ${taskLabel}`}
        <span className="task-toolbar__counter-detail">
          {` · ${pending} pending · ${completed} completed`}
        </span>
      </p>

      <div
        className="task-toolbar__filters"
        role="tablist"
        aria-label="Filter tasks"
      >
        {FILTER_OPTIONS.map(({ value, label }) => {
          const isActive = filter === value
          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={
                isActive
                  ? 'task-toolbar__filter task-toolbar__filter--active'
                  : 'task-toolbar__filter'
              }
              onClick={() => onFilterChange(value)}
            >
              {label}
            </button>
          )
        })}
      </div>

      <button
        type="button"
        className="task-toolbar__clear btn-secondary"
        onClick={onClearCompleted}
        disabled={completed === 0}
        aria-label="Clear all completed tasks"
      >
        Clear completed
      </button>
    </div>
  )
}

export default TaskToolbar
