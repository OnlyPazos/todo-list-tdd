import type { Task } from './Task'

export interface TaskRepository {
  getAll(): Task[]
  getById(id: string): Task
  add(task: Task): void
  update(task: Task): void
  delete(id: string): void
}
