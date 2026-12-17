import React, { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ArrowUp, Check, Copy, ExternalLink, Printer, Shield, FileText } from 'lucide-react'

export default function Layout({ children }) {
  const location = useLocation()
  const [copied, setCopied] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 280)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Sticky Brand Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm no-print">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center justify-between">
            <a
              href="https://www.clipherforgeexchange.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <img
                src="./logo.png"
                alt="ClipherForge Exchange Logo"
                className="h-10 w-auto object-contain"
              />
            </a>
            <a
              href="https://www.clipherforgeexchange.com"
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-navy text-white hover:bg-brandBlue transition-colors"
            >
              Visit Exchange <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <nav className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0">
            <NavLink
              to="/privacy-policy"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-navy to-brandBlue text-white shadow-sm'
                    : 'text-slate-600 hover:text-navy hover:bg-slate-100'
                }`
              }
            >
              <Shield className="w-4 h-4" />
              Privacy Policy
            </NavLink>
            <NavLink
              to="/terms-of-service"
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-navy to-brandBlue text-white shadow-sm'
                    : 'text-slate-600 hover:text-navy hover:bg-slate-100'
                }`
              }
            >
              <FileText className="w-4 h-4" />
              Terms of Service
            </NavLink>

            <a
              href="https://www.clipherforgeexchange.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 ml-2 text-xs font-semibold px-3.5 py-2 rounded-lg bg-gradient-to-r from-brandOrange to-brandAmber text-white hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Visit Exchange <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {/* Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 no-print">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-brandOrange"></span>
            Last updated: December 2026
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-brandBlue hover:text-brandBlue transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-brandBlue hover:text-brandBlue transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        </div>

        {children}
      </main>

      {/* Footer */}
      <footer className="bg-navy text-slate-300 mt-12 no-print">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="text-center sm:text-left">
            <p className="font-bold text-white">ClipherForge Exchange</p>
            <p className="text-xs text-slate-400 mt-1">
              Questions? Contact{' '}
              <a
                href="mailto:customersupport@clipherforgeexchange.com"
                className="text-brandAmber hover:underline"
              >
                customersupport@clipherforgeexchange.com
              </a>
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs font-medium">
            <NavLink to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </NavLink>
            <NavLink to="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </NavLink>
            <a
              href="https://www.clipherforgeexchange.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Main Website
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 p-3 rounded-full bg-navy text-white shadow-lg hover:bg-brandBlue transition-colors no-print"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
