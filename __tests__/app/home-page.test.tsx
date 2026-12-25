import React from 'react'
import { render, screen, within } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import HomePage from '../../src/app/home-page'
import { helpLines } from '../../src/data/help-lines'
import { services } from '../../src/data/services'
import { siteConfig } from '../../src/lib/site.config'

expect.extend(toHaveNoViolations)

describe('HomePage (app/home-page)', () => {
  it('shows every help line as a call link', () => {
    render(<HomePage />)
    for (const line of helpLines) {
      const link = screen.getByRole('link', { name: line.display })
      expect(link).toHaveAttribute('href', line.href)
      const dialed = line.href.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
      const shown = line.display.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
      expect(dialed).toBe(shown)
    }
  })

  it('lists the eight services from the charity site', () => {
    const { container } = render(<HomePage />)
    const section = container.querySelector<HTMLElement>('#services')!
    expect(within(section).getAllByRole('listitem')).toHaveLength(8)
    for (const service of services) expect(within(section).getByText(service)).toBeInTheDocument()
  })

  it('shows the charity email and phone once they are supplied', () => {
    const { contactEmail, phone, pending } = siteConfig
    try {
      siteConfig.contactEmail = 'hello@example.org'
      siteConfig.phone = { display: '(555) 010-0000', tel: '5550100000' }
      siteConfig.pending = []
      render(<HomePage />)
      expect(screen.getByRole('link', { name: 'hello@example.org' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: '(555) 010-0000' })).toBeInTheDocument()
    } finally {
      Object.assign(siteConfig, { contactEmail, phone, pending })
    }
  })

  it('carries none of the sample text the old site shipped with', () => {
    const { container } = render(<HomePage />)
    expect(container.textContent).not.toMatch(/lorem|ipsum|example@|111-222|Street No/i)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<HomePage />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
