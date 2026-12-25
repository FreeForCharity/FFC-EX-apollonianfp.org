import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Header from '../../src/components/header'
import { siteConfig } from '../../src/lib/site.config'

// Extend Jest matchers
expect.extend(toHaveNoViolations)

// Mock next/navigation
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/'),
}))

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <div {...props}>{children}</div>
    ),
    nav: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => (
      <nav {...props}>{children}</nav>
    ),
  },
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}))

describe('Header component', () => {
  it('should render the header', () => {
    render(<Header />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it("should display the site's logo, named for the site", () => {
    render(<Header />)
    // The logo's alt text is the site's own name, so this case survives a
    // rebrand instead of pinning the pre-rebrand literal.
    expect(screen.getByAltText(siteConfig.name)).toBeInTheDocument()
  })

  it('should display Home navigation link', () => {
    render(<Header />)
    expect(screen.getByText('Home')).toBeInTheDocument()
  })

  it('should have navigation links', () => {
    render(<Header />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
  })

  it('should have a mobile menu button', () => {
    render(<Header />)
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(0)
  })

  it('should display all expected navigation items', () => {
    render(<Header />)
    const navItems = ['Home', 'Get help now', 'Who we are', 'Services', 'Contact']
    for (const item of navItems) {
      expect(screen.getAllByText(item).length).toBeGreaterThanOrEqual(1)
    }
  })

  it('should have mobile menu button with correct aria-label', () => {
    render(<Header />)
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument()
  })

  it('should toggle mobile menu open on button click', () => {
    render(<Header />)
    fireEvent.click(screen.getByLabelText('Open menu'))
    expect(screen.getByLabelText('Close menu')).toBeInTheDocument()
  })

  it('should have the logo link to homepage', () => {
    render(<Header />)
    const logo = screen.getByAltText(siteConfig.name)
    const logoLink = logo.closest('a')
    expect(logoLink).toHaveAttribute('href', '/')
  })

  it('should not have accessibility violations', async () => {
    const { container } = render(<Header />)
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })

  it('should shrink header on scroll', () => {
    render(<Header />)
    const header = screen.getByRole('banner')
    expect(header.className).toContain('h-[80px]')

    // Simulate scrolling past threshold
    Object.defineProperty(window, 'scrollY', { value: 100, writable: true })
    fireEvent.scroll(window)

    expect(header.className).toContain('h-[60px]')
  })

  it('should close mobile menu when a link is clicked', () => {
    render(<Header />)
    // Open mobile menu
    fireEvent.click(screen.getByLabelText('Open menu'))
    expect(screen.getByLabelText('Close menu')).toBeInTheDocument()

    // Click a nav link inside the mobile menu area
    const homeLinks = screen.getAllByText('Home')
    // Click the last one (mobile menu duplicate)
    fireEvent.click(homeLinks[homeLinks.length - 1])

    // After clicking a link, menu should close (button reverts to Open menu)
    expect(screen.getByLabelText('Open menu')).toBeInTheDocument()
  })
})
