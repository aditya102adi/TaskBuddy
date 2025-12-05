import React from 'react'
import Taskform from './Components/Taskform'
import TaskList from './Components/Tasklist'
import ProgressTracker from './Components/ProgressTracker'

export default function App() {
  return (
    <div>
        <h2>Task Buddy</h2>
        <p>Your friendly Task Manager</p>

        <Taskform />
        <TaskList />
        <ProgressTracker />
        <button>Clear all Tasks</button>
    </div>
  )
}
