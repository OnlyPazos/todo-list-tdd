export class Task {
  constructor(
    public readonly id: string,
    public title: string,
    public completed: boolean = false
  ) {
    if (!title || title.trim() === '') {
      throw new Error('Task title cannot be empty')
    }
  }

  rename(title: string): Task {
    return new Task(this.id, title, this.completed)
  }

  uncomplete(): Task {
    return new Task(this.id, this.title, false)
  }

  complete(): Task {
    return new Task(this.id, this.title, true)
  }
}
