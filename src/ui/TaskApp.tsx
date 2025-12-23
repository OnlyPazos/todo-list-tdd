import { useState } from 'react'
import type { Task } from '../domain/Task'
import { TaskService } from '../domain/TaskService'
import { InMemoryTaskRepository } from '../infrastructure/InMemoryTaskRepository'
import { TaskList } from './TaskList'

const service = new TaskService(new InMemoryTaskRepository())

export function TaskApp() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')

  const refresh = () => setTasks(service.getAll())

  const addTask = () => {
    service.create(title)
    setTitle('')
    refresh()
  }

  const completeTask = (task: Task) => {
    const completedTask = task.complete()
    service.update(completedTask)
    refresh()
  }

  return (
    <div style={{ height: '100%' }}>
      <h1>ToDo</h1>

      <input
        name="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button type="button" onClick={addTask} disabled={title.trim() === ''}>
        Add
      </button>

      <TaskList tasks={tasks} onComplete={completeTask} />
    </div>
  )
}
