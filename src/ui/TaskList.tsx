import type { Task } from '../domain/Task'

type Props = {
  tasks: Task[]
  onComplete(task: Task): void
}

export function TaskList({ tasks, onComplete }: Props) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <span
            style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
          >
            {task.title}
          </span>
          {!task.completed && (
            <button type="button" onClick={() => onComplete(task)}>
              ✔
            </button>
          )}
        </li>
      ))}
    </ul>
  )
}
