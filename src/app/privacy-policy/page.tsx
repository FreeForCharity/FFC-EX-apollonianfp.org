import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig, siteUrl } from '@/lib/site.config'
import { pageMetadata } from '@/lib/pageMetadata'
import ContactDetails from '@/components/policy/ContactDetails'
import SupportingOrgDisclosure from '@/components/policy/SupportingOrgDisclosure'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name}`,
  path: '/privacy-policy',
})

const h2 = 'mt-8 mb-3 text-[26px] leading-tight font-[600] text-primary'
const p = 'pb-3 text-[16px] leading-relaxed text-gray-800'
const ul = 'list-disc space-y-2 pb-3 pl-6 text-[16px] leading-relaxed text-gray-800'

export default function PrivacyPolicy() {
  return (
    <main id="main-content" className="pt-[130px] pb-[54px]">
      <div className="mx-auto w-[90%] max-w-[800px]">
        <h1 className="mb-2 text-[38px] leading-tight font-[600] text-primary">Privacy Policy</h1>
        <p className={p}>Effective date: December 25, 2026</p>
        <p className={p}>
          At {siteConfig.name}, accessible from{' '}
          <a href={siteUrl('/')} className="break-all text-primary underline">
            {siteUrl('/')}
          </a>
          , your privacy and safety come first. This policy covers {siteConfig.name} and this
          website only.
        </p>

        <h2 className={h2}>What this website collects</h2>
        <p className={p}>
          The website itself collects very little. It has no forms, no comments, no accounts and no
          online payments. It uses no analytics, advertising tags or session recording, and it sets
          no cookies. See our{' '}
          <Link href="/cookie-policy" className="text-primary underline">
            Cookie Policy
          </Link>
          .
        </p>
        <p className={p}>
          The companies that deliver the site keep ordinary server records, described in the next
          section. Your own browser may also list this site in its history. If someone else can see
          your device, you can remove the visit in your browser&apos;s history settings, or use a
          private window or a device they do not use.
        </p>

        <h2 className={h2}>Who we are, and how this site is provided</h2>
        <SupportingOrgDisclosure />

        <h2 className={h2}>If you contact us</h2>
        <p className={p}>
          If you write to or call {siteConfig.name}, we receive what you choose to tell us. We use
          it to answer you and to help with what you asked for. We do not sell, trade or rent
          personal information, and we share it only:
        </p>
        <ul className={ul}>
          <li>when you ask us to or agree to it;</li>
          <li>when the law requires it, or in answer to a valid request from an authority.</li>
        </ul>

        <h2 className={h2}>Links to other sites</h2>
        <p className={p}>
          This site links to websites and hotlines run by others. They have their own privacy
          policies, and this policy does not cover them.
        </p>

        <h2 className={h2}>Your rights</h2>
        <p className={p}>
          You can ask us what personal information we hold about you, and ask us to correct it or
          delete it. Laws where you live, such as the GDPR in Europe and the UK or the CCPA in
          California, may give you further rights. We do not sell personal information or share it
          for advertising. Use the contact details below, and we will tell you plainly if the law
          requires us to keep something.
        </p>

        <h2 className={h2}>Children</h2>
        <p className={p}>
          This website is not directed to children under 13, and it does not knowingly collect
          personal information from them.
        </p>

        <h2 className={h2}>Changes to this policy</h2>
        <p className={p}>
          If we change this policy, we will post the new version on this page with a new effective
          date.
        </p>

        <h2 className={h2}>Contact us</h2>
        <ContactDetails />
      </div>
    </main>
  )
}
