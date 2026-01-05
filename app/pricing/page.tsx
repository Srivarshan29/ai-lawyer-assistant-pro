"use client"

import Link from "next/link"

export default function PricingPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-semibold text-pretty">Plans & Pricing</h1>
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          Back to Dashboard
        </Link>
      </div>

      <p className="text-sm text-muted-foreground mb-6">
        Choose the plan that fits your practice. Upgrade anytime. No credit card required to start on Free.
      </p>

      <section className="grid md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <div className="rounded-lg border p-6">
          <h2 className="text-xl font-medium">Free</h2>
          <p className="text-sm text-muted-foreground mt-1">Get started with the basics.</p>
          <div className="mt-4 text-3xl font-semibold">
            $0<span className="text-base font-normal text-muted-foreground">/mo</span>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>• Dashboard and navigation</li>
            <li>• Document uploads (limited)</li>
            <li>• Legal Research (basic search)</li>
            <li>• Clients (local-only)</li>
            <li>• Compliance Check (basic)</li>
            <li>• AI Chat Assistant (up to 2,000 characters per reply)</li>
          </ul>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm hover:bg-accent"
          >
            Continue Free
          </Link>
        </div>

        {/* Pro Plan */}
        <div className="rounded-lg border p-6 ring-1 ring-blue-500/20">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-blue-700 px-2.5 py-1 text-xs">
            Most Popular
          </div>
          <h2 className="text-xl font-medium mt-2">Pro</h2>
          <p className="text-sm text-muted-foreground mt-1">Powerful tools for solo attorneys and small firms.</p>
          <div className="mt-4 text-3xl font-semibold">
            $29<span className="text-base font-normal text-muted-foreground">/mo</span>
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>• Larger document uploads and storage</li>
            <li>• Legal Research with filters, summaries, and citations</li>
            <li>• Client Management with CSV import/export</li>
            <li>• AI Chat Assistant with longer replies</li>
            <li>• Compliance Check with risk scoring and downloadable reports</li>
            <li>• Priority support</li>
          </ul>
          <Link
            href="/checkout"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
          >
            Upgrade to Pro
          </Link>
          <p className="text-xs text-muted-foreground mt-2">
            Checkout is a placeholder. We can wire Stripe or a payment provider on request.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h3 className="text-base font-medium">Enterprise</h3>
        <p className="text-sm text-muted-foreground">SSO, advanced security, audit logs, and custom agreements.</p>
        <a
          href="mailto:sales@example.com?subject=AI%20Lawyer%20Assistant%20Enterprise"
          className="inline-flex mt-3 text-sm text-blue-600 hover:underline"
        >
          Contact Sales
        </a>
      </section>
    </main>
  )
}
