import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { BookingPage } from '../pages/BookingPage'

describe('booking preview', () => {
  it('advances through the first step and preserves entered dates', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><BookingPage /></MemoryRouter>)

    await user.type(screen.getByLabelText(/Dato for avreise/), '2026-12-10')
    await user.type(screen.getByLabelText(/Dato for retur/), '2026-12-15')
    await user.click(screen.getByRole('button', { name: 'Fortsett' }))

    expect(screen.getByRole('heading', { name: 'Kontakt og bilopplysninger' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Tilbake' }))
    expect(screen.getByDisplayValue('2026-12-10')).toBeInTheDocument()
  })
})
