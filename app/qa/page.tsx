"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"

type QA = {
  q: string
  a: React.ReactNode
  tag?: "general" | "exam"
}

const qaList: QA[] = [
  {
    q: "What is the difference between civil law and criminal law?",
    tag: "general",
    a: (
      <div className="space-y-2">
        <p>
          - Who brings the case: Criminal cases are brought by the government; civil cases are brought by private
          parties.
        </p>
        <p>
          - Burden of proof: Criminal—beyond a reasonable doubt. Civil—preponderance of the evidence (sometimes clear
          and convincing).
        </p>
        <p>
          - Outcomes: Criminal—incarceration, fines, probation. Civil—damages, injunctions, declaratory relief, specific
          performance.
        </p>
        <p>
          - Protections: Criminal defendants get added constitutional protections (counsel, self‑incrimination
          privilege, double jeopardy).
        </p>
      </div>
    ),
  },
  {
    q: "How does double jeopardy work in criminal cases?",
    tag: "general",
    a: (
      <div className="space-y-2">
        <p>
          The Double Jeopardy Clause (U.S. 5th Amendment) bars: (1) a second prosecution after acquittal, (2) a second
          prosecution after conviction, and (3) multiple punishments for the same offense.
        </p>
        <p>
          “Same offense” uses Blockburger’s same‑elements test. Exceptions include separate sovereigns, retrial after
          reversal (not for insufficiency), manifest necessity mistrials, and different offenses with distinct elements.
        </p>
      </div>
    ),
  },
  {
    q: "What are the essential elements of a valid contract?",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Offer, acceptance, consideration (bargained‑for exchange)</li>
        <li>Mutual assent and definite terms</li>
        <li>Capacity and lawful subject matter</li>
        <li>Statute of Frauds compliance when applicable</li>
        <li>No valid defenses (fraud, duress, mistake, illegality, unconscionability)</li>
      </ul>
    ),
  },
  {
    q: "How does intellectual property law protect inventions and creative works?",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Patents: exclusive rights to make/use/sell inventions for limited terms in exchange for disclosure.</li>
        <li>Copyrights: protect original works fixed in a tangible medium; grant exclusive exploitation rights.</li>
        <li>Trademarks: protect source identifiers; avoid consumer confusion; can last indefinitely with use.</li>
        <li>Trade secrets: protect valuable confidential info maintained with reasonable secrecy measures.</li>
      </ul>
    ),
  },
  {
    q: "What rights does a tenant have under a lease agreement?",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Implied warranty of habitability and covenant of quiet enjoyment</li>
        <li>Notice before landlord entry (emergencies excepted)</li>
        <li>Anti‑retaliation, anti‑discrimination protections</li>
        <li>Deposit handling and return per statute; due process before eviction</li>
      </ul>
    ),
  },
  {
    q: "Constitutional Law – overview",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Structure: separation of powers and federalism; judicial review.</li>
        <li>Rights: incorporation of Bill of Rights; speech, religion, due process, equal protection.</li>
        <li>Justiciability: standing, ripeness, mootness, political questions.</li>
        <li>
          Scrutiny: strict (compelling/narrowly tailored), intermediate (important/substantially related), rational
          basis.
        </li>
      </ul>
    ),
  },
  {
    q: "Contract Law – overview",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Formation: offer, acceptance, consideration; capacity and legality.</li>
        <li>Writing/interpretation: Statute of Frauds; parol evidence; course of dealing/performance.</li>
        <li>Performance/breach: conditions, substantial performance, anticipatory repudiation, cure.</li>
        <li>Remedies: expectation, reliance, restitution; specific performance/injunction when damages inadequate.</li>
      </ul>
    ),
  },
  {
    q: "Corporate / Business Law – overview",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Entities: partnerships, LLCs, corporations; limited liability and pass‑through taxation options.</li>
        <li>Governance: board/officers; fiduciary duties of care and loyalty; business‑judgment deference.</li>
        <li>Transactions/compliance: securities disclosures/anti‑fraud, M&A duties, agency/authority.</li>
        <li>Operations: UCC sales, employment, IP, and regulatory compliance.</li>
      </ul>
    ),
  },
  {
    q: "Property & Family Law – overview",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Property: estates/interests, landlord‑tenant, servitudes, conveyancing/recording, adverse possession.</li>
        <li>Family: marriage/divorce, custody/visitation, child/spousal support, property division standards.</li>
        <li>Best interests of the child drives custody; procedures and notice are jurisdiction‑specific.</li>
      </ul>
    ),
  },
  {
    q: "International Law – overview",
    tag: "general",
    a: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          Public international law (states/IOs) and private international law (conflicts, jurisdiction, enforcement).
        </li>
        <li>Sources: treaties, customary international law, general principles, persuasive decisions/scholarship.</li>
        <li>
          Topics: treaty interpretation, sovereign immunity, human rights, extraterritorial jurisdiction, judgment
          recognition.
        </li>
      </ul>
    ),
  },
  // Exam / Practice (IRAC style)
  {
    q: "A offers to sell his car to B for $10,000. Before B accepts, A sells the car to C. Can B enforce the contract?",
    tag: "exam",
    a: (
      <div className="space-y-2">
        <p>
          <strong>Issue:</strong> Whether an enforceable contract formed before A revoked the offer by selling to C.
        </p>
        <p>
          <strong>Rule:</strong> An offer is revocable at any time prior to acceptance unless it’s an option supported
          by consideration (or otherwise irrevocable, e.g., UCC firm offer).
        </p>
        <p>
          <strong>Analysis:</strong> B had not accepted when A sold to C; that sale constitutes revocation. No option or
          firm‑offer facts are present.
        </p>
        <p>
          <strong>Conclusion:</strong> No contract formed; B generally cannot enforce. A narrow reliance claim
          (promissory estoppel) might support reliance damages if B reasonably relied, but facts are insufficient.
        </p>
      </div>
    ),
  },
  {
    q: "Police searched D’s house without a warrant and found drugs. Is the evidence admissible?",
    tag: "exam",
    a: (
      <div className="space-y-2">
        <p>
          <strong>Issue:</strong> Whether a warrantless home search is justified by an exception to the Fourth Amendment
          warrant requirement.
        </p>
        <p>
          <strong>Rule:</strong> Home searches without a warrant are presumptively unreasonable; exclusion applies
          unless an exception (consent, exigent circumstances, plain view from lawful vantage, search incident to arrest
          limits, protective sweep, probation/parole conditions, good‑faith, inevitable discovery) applies.
        </p>
        <p>
          <strong>Analysis:</strong> On these facts no exception is shown. The search is presumptively unlawful;
          evidence is subject to suppression, including derivative “fruit.”
        </p>
        <p>
          <strong>Conclusion:</strong> Suppression likely unless the state proves a valid exception.
        </p>
      </div>
    ),
  },
  {
    q: "Company X fired Employee Y after Y reported unsafe conditions. Discuss legal implications.",
    tag: "exam",
    a: (
      <div className="space-y-2">
        <p>
          <strong>Issue:</strong> Retaliation for protected whistleblowing activity.
        </p>
        <p>
          <strong>Rule:</strong> Laws (e.g., OSHA §11(c), state whistleblower acts) prohibit adverse action for
          protected safety complaints; elements: protected activity, adverse action, causation.
        </p>
        <p>
          <strong>Analysis:</strong> Reporting unsafe conditions is protected; termination is an adverse action.
          Temporal proximity/records can show causation.
        </p>
        <p>
          <strong>Conclusion:</strong> Y has a plausible retaliation claim with remedies like reinstatement, back pay,
          compensatories, and fees (deadlines to file apply).
        </p>
      </div>
    ),
  },
  {
    q: "What remedies are available for defamation?",
    tag: "exam",
    a: (
      <div className="space-y-2">
        <p>
          <strong>Issue:</strong> Available relief when a false statement harms reputation.
        </p>
        <p>
          <strong>Rule:</strong> Damages (general, special/economic, punitive where actual malice), possible declaratory
          relief; prospective injunctions are rare due to prior restraint concerns.
        </p>
        <p>
          <strong>Analysis:</strong> Public figures must prove actual malice; retraction statutes can mitigate damages.
        </p>
        <p>
          <strong>Conclusion:</strong> Predominantly damages; limited equitable relief depending on jurisdiction.
        </p>
      </div>
    ),
  },
  {
    q: "Is a clickwrap online agreement enforceable?",
    tag: "exam",
    a: (
      <div className="space-y-2">
        <p>
          <strong>Issue:</strong> Enforceability of an online assent mechanism.
        </p>
        <p>
          <strong>Rule:</strong> Clickwraps are generally enforceable when notice is clear/conspicuous, terms are
          accessible, and the user takes affirmative assent (checkbox/button) that is recorded.
        </p>
        <p>
          <strong>Analysis:</strong> Courts scrutinize procedural/substantive unconscionability and conspicuousness,
          especially for arbitration/class‑waiver clauses. Browsewraps (passive) are weaker than clickwraps.
        </p>
        <p>
          <strong>Conclusion:</strong> Enforceable if implemented with clear notice and affirmative assent.
        </p>
      </div>
    ),
  },
]

export default function QAPage() {
  const [filter, setFilter] = useState<"all" | "general" | "exam">("all")
  const filtered = qaList.filter((x) => (filter === "all" ? true : x.tag === filter))

  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-pretty">AI Legal Assistant – Quick Answers</h1>
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          Back to Dashboard
        </Link>
      </header>

      <p className="text-sm text-muted-foreground">
        General information for study/reference only, not legal advice. For specific matters, consult a licensed
        attorney in your jurisdiction.
      </p>

      <div className="flex items-center gap-2">
        <button
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
          className={`px-3 py-1.5 rounded border ${filter === "all" ? "bg-blue-600 text-white border-blue-600" : "bg-background"}`}
        >
          All
        </button>
        <button
          aria-pressed={filter === "general"}
          onClick={() => setFilter("general")}
          className={`px-3 py-1.5 rounded border ${filter === "general" ? "bg-blue-600 text-white border-blue-600" : "bg-background"}`}
        >
          General Law
        </button>
        <button
          aria-pressed={filter === "exam"}
          onClick={() => setFilter("exam")}
          className={`px-3 py-1.5 rounded border ${filter === "exam" ? "bg-blue-600 text-white border-blue-600" : "bg-background"}`}
        >
          Exam / Practice
        </button>
      </div>

      <ul className="space-y-6">
        {filtered.map((item, idx) => (
          <li key={idx} className="rounded-lg border p-4">
            <h2 className="font-medium">{item.q}</h2>
            <div className="mt-3 text-sm leading-6">{item.a}</div>
          </li>
        ))}
      </ul>
    </main>
  )
}
