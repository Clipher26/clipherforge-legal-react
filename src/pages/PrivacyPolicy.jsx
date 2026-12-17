import React from 'react'
import { Link } from 'react-router-dom'
import { Shield, Mail, ArrowRight } from 'lucide-react'

const sections = [
  {
    id: 'information-collected',
    title: 'Information Collected',
    content:
      'Email address, account credentials, transaction history, device and usage data necessary to operate the exchange.',
  },
  {
    id: 'use-of-information',
    title: 'Use of Information',
    content:
      'To provide trading, wallet, and account services; to prevent fraud and abuse; to comply with legal obligations.',
  },
  {
    id: 'data-security',
    title: 'Data Security',
    content:
      'We use industry-standard security including Supabase authentication and encrypted transport. You are responsible for keeping credentials safe.',
  },
  {
    id: 'third-parties',
    title: 'Third Parties',
    content: 'Authentication is provided by Supabase. We do not sell personal data.',
  },
]

export default function PrivacyPolicy() {
  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Banner */}
      <div className="bg-gradient-to-r from-navy to-brandBlue px-6 sm:px-10 py-8 text-white">
        <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <Shield className="w-3.5 h-3.5" />
          Legal Documentation
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase italic">
          Privacy Policy
        </h1>
        <p className="mt-2 text-blue-100 text-sm sm:text-base max-w-2xl">
          ClipherForge Exchange (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy describes how we
          collect, use, and protect your information.
        </p>
      </div>

      <div className="px-6 sm:px-10 py-8 space-y-8">
        {/* Quick Jump */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 no-print">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Quick Jump
          </p>
          <div className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-navy hover:border-brandBlue hover:text-brandBlue transition-colors"
              >
                {s.title}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-navy hover:border-brandBlue hover:text-brandBlue transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Policy Sections */}
        <div className="space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
          {sections.map((s, idx) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-lg font-bold text-navy flex items-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-blue-50 text-brandBlue text-xs font-extrabold">
                  {idx + 1}
                </span>
                {s.title}
              </h2>
              <p className="pl-8">{s.content}</p>
            </section>
          ))}

          {/* Contact Section */}
          <section id="contact" className="scroll-mt-24 pt-2">
            <h2 className="text-lg font-bold text-navy flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-orange-50 text-brandOrange text-xs font-extrabold">
                5
              </span>
              Contact
            </h2>
            <div className="ml-8 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-brandOrange flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">Privacy Questions</p>
                  <a
                    href="mailto:customersupport@clipherforgeexchange.com"
                    className="font-bold text-navy hover:text-brandBlue transition-colors break-all"
                  >
                    customersupport@clipherforgeexchange.com
                  </a>
                </div>
              </div>
              <Link
                to="/terms-of-service"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brandBlue hover:underline shrink-0"
              >
                View Terms of Service <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  )
}
