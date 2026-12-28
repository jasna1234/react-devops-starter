import { useState } from 'react'

const initialTasks = [
  { id: 1, title: 'Learn Git basics', done: true },
  { id: 2, title: 'Build a Docker image', done: false },
  { id: 3, title: 'Run the app with Docker Compose', done: false }
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [newTask, setNewTask] = useState('')

  function addTask(event) {
    event.preventDefault()
    if (!newTask.trim()) return
    setTasks([...tasks, { id: Date.now(), title: newTask.trim(), done: false }])
    setNewTask('')
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ))
  }

  return (
    <main className="container">
      <p className="eyebrow">REACT + DEVOPS PRACTICE</p>
      <h1>DevOps CI/CD Deployment Successful!</h1>
      <p className="intro">A tiny React app to practise building, containerising and deploying.</p>

      <form onSubmit={addTask}>
        <input
          value={newTask}
          onChange={event => setNewTask(event.target.value)}
          placeholder="Add a task..."
          aria-label="New task"
        />
        <button type="submit">Add task</button>
      </form>

      <section className="task-list">
        {tasks.map(task => (
          <label className={task.done ? 'task completed' : 'task'} key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span>{task.title}</span>
          </label>
        ))}
      </section>
      <p className="count">{tasks.filter(task => task.done).length} of {tasks.length} tasks completed</p>
      <footer>Starter project • React + Vite</footer>
    </main>
  )
}