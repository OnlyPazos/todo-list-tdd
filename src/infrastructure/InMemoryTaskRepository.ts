import { Task } from '../domain/Task'
import type { TaskRepository } from '../domain/TaskRepository'

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = []

  getAll(): Task[] {
    return [...this.tasks]
  }

  getById(id: string): Task {
    const found = this.tasks.find((t) => t.id === id)

    if (!found) {
      throw new Error('Task not found')
    }

    return new Task(found.id, found.title, found.completed)
  }

  add(task: Task): void {
    this.tasks = [...this.tasks, task]
  }

  delete(id: string): void {
    this.tasks = [...this.tasks.filter(t => t.id !== id)]
  }

  update(task: Task): void {
    this.tasks = [...this.tasks.map((t) => (t.id === task.id ? task : t))]
  }
}
