import { beforeEach, describe, expect, it } from '@rstest/core'
import { Task } from '../src/domain/Task'
import { TaskService } from '../src/domain/TaskService'
import { InMemoryTaskRepository } from '../src/infrastructure/InMemoryTaskRepository'

describe('TaskService', () => {
  let service: TaskService

  beforeEach(() => {
    service = new TaskService(new InMemoryTaskRepository())
  })

  it('creates a task', () => {
    const task = service.create('Learn SOLID')

    expect(task.title).toBe('Learn SOLID')
    expect(service.getAll()).toHaveLength(1)
  })

  it('renames a task', () => {
    const task = service.create('Learn SOLID')
    const renamedTask = task.rename('Another name')

    expect(renamedTask.title).toBe('Another name')
  })

  it('completes a task', () => {
    const task = service.create('Learn SOLID')
    const completed = task.complete()

    expect(completed.completed).toBe(true)
  })

  it('uncompletes a task', () => {
    const task = service.create('Learn SOLID')
    const completed = task.complete()
    const uncompleted = completed.uncomplete()

    expect(uncompleted.completed).toBe(false)
  })

  it('deletes a task', () => {
    const task = service.create('Learn SOLID')
    service.delete(task.id)

    expect(service.getAll).toHaveLength(0)
  })

  it('cannot create task with empty title', () => {
    expect(() => new Task('1', '')).toThrow('Task title cannot be empty')
  })
})
