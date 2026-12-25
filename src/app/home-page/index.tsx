import React from 'react'
import {
  Briefcase,
  HeartHandshake,
  House,
  MapPin,
  Megaphone,
  MessagesSquare,
  Phone,
  Mail,
  Scale,
  ShieldCheck,
  Utensils,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { assetPath } from '@/lib/assetPath'
import { PENDING_TEXT, irsStatusHref, isPending, mailtoHref, siteConfig } from '@/lib/site.config'
import { helpLines } from '@/data/help-lines'
import { services } from '@/data/services'

const serviceIcons: Record<(typeof services)[number], LucideIcon> = {
  'Crisis response': HeartHandshake,
  'Safe temporary housing': House,
  'Assistance with food': Utensils,
  Advocacy: Megaphone,
  Counseling: MessagesSquare,
  'Legal assistance': Scale,
  'Safety planning': ShieldCheck,
  'Assistance with finding employment': Briefcase,
}

const h2 = 'heading text-[30px] md:text-[38px] leading-tight font-[600] text-primary'

export default function HomePage() {
  const phone = siteConfig.phone.tel.trim() && siteConfig.phone.display.trim()

  return (
    <>
      <section id="hero" className="bg-[#f6effa] pt-[80px]">
        <div className="ffc-container grid items-center gap-8 py-12 md:grid-cols-[1.15fr_1fr] md:py-20">
          <div className="order-2 md:order-1">
            <h1 className="heading text-[40px] leading-[1.08] font-[600] text-primary md:text-[60px]">
              Voice of victims, home for advocates
            </h1>
            <p className="mt-5 max-w-[34em] text-[18px] leading-relaxed text-gray-800">
              Raising public awareness of domestic violence, and supporting victims and their
              dependents.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#help"
                className="rounded-md border-2 border-primary bg-primary px-6 py-3 text-[17px] font-[700] text-white hover:bg-[#4f0f68]"
              >
                Get help now
              </a>
              <a
                href="#services"
                className="rounded-md border-2 border-primary px-6 py-3 text-[17px] font-[700] text-primary hover:bg-white"
              >
                See our services
              </a>
            </div>
          </div>
          <img
            src={assetPath('/Images/apollonia-foundation-logo.webp')}
            alt="Apollonia Foundation: Silent No More"
            width={710}
            height={960}
            className="order-1 mx-auto h-auto w-[160px] md:order-2 md:w-[330px]"
          />
        </div>
      </section>

      <section id="help" className="scroll-mt-[60px] bg-primary text-white">
        <div className="ffc-container py-12 md:py-14">
          <h2 className="heading text-[30px] leading-tight font-[600] md:text-[38px]">
            Need help right now?
          </h2>
          <p className="mt-2 text-[17px]">
            These hotlines are run by other organizations, not by {siteConfig.name}.
          </p>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {helpLines.map((line) => (
              <li key={line.name} className="border-l-4 border-[#e58ad3] pl-5">
                <p className="text-[17px] font-[700]">{line.name}</p>
                <a
                  href={line.href}
                  className="mt-1 inline-block text-[28px] font-[700] whitespace-nowrap underline decoration-2 underline-offset-4 hover:no-underline"
                >
                  {line.display}
                </a>
                <p className="mt-1 text-[16px]">{line.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="scroll-mt-[60px]">
        <div className="ffc-container grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h2 className={h2}>Who we are</h2>
            <p className="mt-5 text-[18px] leading-relaxed text-gray-800">
              We assist in increasing public awareness about, and prevention of, domestic violence.
            </p>
            <p className="mt-4 text-[18px] leading-relaxed text-gray-800">
              We also assist in providing supportive services for victims of domestic violence and
              their dependents.
            </p>
          </div>
          <img
            src={assetPath('/Images/joined-hands.webp')}
            alt=""
            width={1000}
            height={720}
            loading="lazy"
            className="h-[260px] w-full rounded-lg object-cover md:h-[360px]"
          />
        </div>
      </section>

      <section id="services" className="scroll-mt-[60px] bg-[#faf7fb]">
        <div className="ffc-container py-14 md:py-20">
          <h2 className={h2}>Our services</h2>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {services.map((service) => {
              const Icon = serviceIcons[service]
              return (
                <li
                  key={service}
                  className="flex items-center gap-4 border-b border-[#dfcfe8] py-5 text-[19px] font-[700] text-gray-900"
                >
                  <Icon aria-hidden="true" className="h-7 w-7 flex-shrink-0 text-accent" />
                  {service}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="contact" className="scroll-mt-[60px]">
        <div className="ffc-container grid gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h2 className={h2}>Contact</h2>
            <ul className="mt-6 space-y-4 text-[18px] text-gray-800">
              {siteConfig.addresses.map((address) => (
                <li key={address.label} className="flex items-center gap-3">
                  <MapPin aria-hidden="true" className="h-6 w-6 flex-shrink-0 text-accent" />
                  {address.lines.join(', ')}
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail aria-hidden="true" className="h-6 w-6 flex-shrink-0 text-accent" />
                {isPending('email') ? (
                  <span>Email: {PENDING_TEXT.toLowerCase()}</span>
                ) : (
                  <a href={mailtoHref()} className="break-all text-primary underline">
                    {siteConfig.contactEmail}
                  </a>
                )}
              </li>
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="h-6 w-6 flex-shrink-0 text-accent" />
                {phone ? (
                  <a href={`tel:${siteConfig.phone.tel}`} className="text-primary underline">
                    {siteConfig.phone.display}
                  </a>
                ) : (
                  <span>Phone: {PENDING_TEXT.toLowerCase()}</span>
                )}
              </li>
            </ul>
          </div>
          <div>
            <h2 className={h2}>A registered nonprofit</h2>
            <p className="mt-6 text-[18px] leading-relaxed text-gray-800">
              {siteConfig.name} is a 501(c)(3) nonprofit. Its EIN is{' '}
              <span className="whitespace-nowrap">{siteConfig.ein}</span>, and the IRS lists
              donations to it as tax-deductible.
            </p>
            <p className="mt-4 text-[18px]">
              <a
                href={irsStatusHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                See the public IRS record
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
