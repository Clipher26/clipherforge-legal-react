import React from 'react'
import { Link } from 'react-router-dom'
import { FileText, Mail, ArrowRight } from 'lucide-react'

const sections = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    content:
      'By accessing or using ClipherForge Exchange (https://www.clipherforgeexchange.com), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, do not use the platform.',
  },
  {
    id: 'eligibility',
    title: 'Eligibility',
    content:
      'You must be of legal age in your jurisdiction and legally permitted to use digital asset and trading services. You confirm that you are not located in any restricted or sanctioned jurisdiction.',
  },
  {
    id: 'accounts',
    title: 'Account Registration & Security',
    content:
      'You are responsible for providing accurate information and safeguarding your login credentials, API keys, and connected wallets. Authentication is managed securely via Supabase. Notify us immediately if you suspect unauthorized access.',
  },
  {
    id: 'services',
    title: 'Platform Services',
    content:
      'ClipherForge Exchange provides digital asset trading tools, wallet interfaces, and account management features. We may update, suspend, or discontinue any feature at any time.',
  },
  {
    id: 'risk-disclosure',
    title: 'Risk Disclosure',
    content:
      'Digital asset trading involves substantial risk of loss and price volatility. ClipherForge Exchange does not provide financial, investment, or tax advice. You are solely responsible for your trading decisions.',
  },
  {
    id: 'prohibited-conduct',
    title: 'Prohibited Conduct',
    content:
      'You agree not to engage in fraud, market manipulation, money laundering, unauthorized automated scraping, reverse engineering, or any activity that violates applicable laws or disrupts platform infrastructure.',
  },
  {
    id: 'fees',
    title: 'Fees & Transactions',
    content:
      'Applicable trading, network, or service fees are displayed prior to confirming transactions. Blockchain and executed trade transactions are generally irreversible.',
  },
  {
    id: 'termination',
    title: 'Suspension & Termination',
    content:
      'We reserve the right to suspend or terminate accounts that violate these Terms, pose security risks, or trigger legal or compliance obligations.',
  },
  {
    id: 'liability',
    title: 'Limitation of Liability',
    content:
      'To the maximum extent permitted by law, ClipherForge Exchange is provided "as is" without warranties of any kind. We are not liable for indirect, incidental, or consequential losses arising from your use of the platform.',
  },
  {
    id: 'changes',
    title: 'Changes to Terms',
    content:
      'We may revise these Terms periodically. Continued use of ClipherForge Exchange after updates take effect constitutes acceptance of the revised Terms.',
  },
]

export default function TermsOfService() {
  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Banner */}
      <div className="bg-gradient-to-r from-navy to-brandBlue px-6 sm:px-10 py-8 text-white">
        <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <FileText className="w-3.5 h-3.5" />
          Legal Documentation
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase italic">
          Terms of Service
        </h1>
        <p className="mt-2 text-blue-100 text-sm sm:text-base max-w-2xl">
          Please read these Terms of Service carefully before using ClipherForge Exchange.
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
          </div>
        </div>

        {/* Terms Sections */}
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
          <section id="tos-contact" className="scroll-mt-24 pt-2">
            <h2 className="text-lg font-bold text-navy flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-orange-50 text-brandOrange text-xs font-extrabold">
                11
              </span>
              Contact
            </h2>
            <div className="ml-8 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-brandOrange flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase">Support &amp; Legal</p>
                  <a
                    href="mailto:customersupport@clipherforgeexchange.com"
                    className="font-bold text-navy hover:text-brandBlue transition-colors break-all"
                  >
                    customersupport@clipherforgeexchange.com
                  </a>
                </div>
              </div>
              <Link
                to="/privacy-policy"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brandBlue hover:underline shrink-0"
              >
                View Privacy Policy <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </article>
  )
}
