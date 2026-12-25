import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import RootLayout from '../../src/app/layout'
import CookiePolicy from '../../src/app/cookie-policy/page'
import { GTM_ID } from '../../src/lib/analytics.config'

// The cookie and privacy policies tell visitors there is no tracking. If this
// fails because GTM_ID is now set, rewrite both policies before changing it.
describe('no tracking', () => {
  it('ships no analytics container while the policies say there is none', () => {
    expect(renderToStaticMarkup(<CookiePolicy />)).toContain('This site sets no cookies')
    expect(GTM_ID).toBe('')
  })

  it('renders no tag, consent script, banner or opt-out controls', () => {
    const markup = renderToStaticMarkup(
      <RootLayout>
        <main id="main-content">Content</main>
      </RootLayout>
    )
    expect(markup).not.toMatch(/gtm-script|consent-mode-default|Cookie Preferences|Do Not Sell/)
  })
})
