import { Task } from './Task'
import type { TaskRepository } from './TaskRepository'

export class TaskService {
  constructor(private repository: TaskRepository) {}

  getAll(): Task[] {
    return this.repository.getAll()
  }

  getOne(id: string): Task {
    return this.repository.getById(id)
  }

  create(title: string): Task {
    const newTask = new Task(crypto.randomUUID(), title)
    this.repository.add(newTask)
    return newTask
  }

  update(task: Task): void {
    this.repository.update(task)
  }

  delete(id: string): void {
    this.repository.delete(id)
  }
}
