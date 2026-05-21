import TaskManager from './components/TaskManager/TaskManager'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>Task Manager</h1>
        <p>Add and track your daily tasks.</p>
      </header>
      <TaskManager />
    </main>
  )
}

export default App
