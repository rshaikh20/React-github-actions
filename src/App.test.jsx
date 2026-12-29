
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App Component', () => {
  it('should display the heading', () => {
    render(<App />)

    const heading = screen.getByRole('heading', {
      level: 1,
      name: /Code step by step/ ,
    })

    expect(heading).toBeInTheDocument()
  })
})
