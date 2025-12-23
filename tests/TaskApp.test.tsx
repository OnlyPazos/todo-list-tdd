import { expect, test } from '@rstest/core'
import { fireEvent, render, screen } from '@testing-library/react'
import { TaskApp } from '../src/ui/TaskApp'

test('adds a task from UI', () => {
  render(<TaskApp />)

  fireEvent.change(screen.getByRole('textbox'), {
    target: { value: 'Learn TDD' }
  })

  fireEvent.click(screen.getByText('Add'))

  expect(screen.getByText('Learn TDD')).toBeInTheDocument()
})
