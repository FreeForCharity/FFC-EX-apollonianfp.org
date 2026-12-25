import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/site.config'
import ContactDetails from '@/components/policy/ContactDetails'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}: this site sets no cookies`,
  path: '/cookie-policy',
})

const h2 = 'mt-8 mb-3 text-[26px] leading-tight font-[600] text-primary'
const p = 'pb-3 text-[16px] leading-relaxed text-gray-800'

export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[130px] pb-[54px]">
      <div className="mx-auto w-[90%] max-w-[800px]">
        <h1 className="mb-2 text-[38px] leading-tight font-[600] text-primary">Cookie Policy</h1>
        <p className={p}>Last updated: December 25, 2026</p>

        <h2 className={h2}>This site sets no cookies</h2>
        <p className={p}>
          {siteConfig.name} does not use cookies, analytics, advertising tags or session recording
          on this website. There is nothing to accept or decline, so you will not see a cookie
          banner.
        </p>

        <h2 className={h2}>Your browser still keeps a history</h2>
        <p className={p}>
          Your own browser may list this site in its history. If someone else can see your device,
          you can remove the visit in your browser&apos;s history settings, or use a private window
          or a device they do not use.
        </p>

        <h2 className={h2}>Links to other sites</h2>
        <p className={p}>
          Some links on this site open websites run by others. Those sites may set their own cookies
          under their own policies.
        </p>

        <h2 className={h2}>If this changes</h2>
        <p className={p}>
          If this site starts to use cookies, we will list them on this page first, with what each
          one does and how to turn it off.
        </p>

        <h2 className={h2}>Contact us</h2>
        <p className={p}>
          Questions about this policy can be sent to us at the details below. How we handle personal
          information is in our{' '}
          <Link href="/privacy-policy" className="text-primary underline">
            Privacy Policy
          </Link>
          .
        </p>
        <ContactDetails />
      </div>
    </main>
  )
}
