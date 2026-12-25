'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { FiMenu } from 'react-icons/fi'
import { RxCross2 } from 'react-icons/rx'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '@/lib/site.config'
import { assetPath } from '@/lib/assetPath'

const menuItems = [
  { label: 'Home', path: '/#hero' },
  { label: 'Get help now', path: '/#help' },
  { label: 'Who we are', path: '/#about' },
  { label: 'Services', path: '/#services' },
  { label: 'Contact', path: '/#contact' },
]

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsMobileMenuOpen(false)

  return (
    <header
      id="header"
      className={`w-full bg-white shadow-sm fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300 ${
        isScrolled ? 'h-[60px]' : 'h-[80px]'
      }`}
    >
      <div className="ffc-container w-full flex items-center justify-between gap-4">
        <Link href="/" onClick={closeMenu} className="flex items-center gap-3 text-primary">
          <img
            src={assetPath('/Images/logo.webp')}
            alt={siteConfig.name}
            width={174}
            height={176}
            className={`w-auto transition-all duration-300 ${isScrolled ? 'h-9' : 'h-12'}`}
          />
          <span aria-hidden="true" className="text-[17px] sm:text-[20px] font-[700] leading-tight">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 font-[600] text-[15px]">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className="block rounded-md px-3 py-2 text-gray-700 hover:bg-[#f6effa] hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-primary"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <RxCross2 className="h-7 w-7" /> : <FiMenu className="h-7 w-7" />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden absolute left-0 top-full w-full overflow-hidden"
          >
            <ul className="border-t-[3px] border-primary bg-white px-4 py-3 shadow-md max-h-[80vh] overflow-auto">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    onClick={closeMenu}
                    className="block rounded-md px-4 py-3 text-[16px] font-[600] text-gray-800 hover:bg-[#f6effa]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header
