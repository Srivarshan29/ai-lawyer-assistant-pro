export type QAEntry = {
  id: string
  q: string
  a: string
  tags?: string[]
}

const qa: QAEntry[] = [
  {
    id: "civil-vs-criminal",
    q: "What is the difference between civil law and criminal law?",
    a: [
      "Civil law resolves disputes between private parties (or a private party and the government acting in a non‑criminal capacity).",
      "Criminal cases are brought by the government to punish offenses against the state.",
      "Burden of proof: criminal—beyond a reasonable doubt; civil—preponderance of the evidence (sometimes clear and convincing).",
      "Outcomes: criminal—incarceration/fines/probation; civil—damages, injunctions, declaratory relief, specific performance.",
      "Criminal defendants also receive added constitutional protections (e.g., right to counsel, privilege against self‑incrimination, double jeopardy).",
    ].join(" "),
    tags: ["criminal", "civil", "burden of proof", "remedies"],
  },
  {
    id: "double-jeopardy",
    q: "How does double jeopardy work in criminal cases?",
    a: [
      "The Double Jeopardy Clause (U.S.) bars (1) a second prosecution after acquittal, (2) a second prosecution after conviction, and (3) multiple punishments for the same offense.",
      "Courts apply the Blockburger test: two offenses are different if each requires proof of a fact the other does not.",
      "Key exceptions include separate sovereigns (state vs. federal), retrial after a defendant’s successful appeal (unless reversal was for insufficient evidence), and mistrial for manifest necessity.",
    ].join(" "),
    tags: ["criminal", "constitutional", "jeopardy", "blockburger"],
  },
  {
    id: "valid-contract",
    q: "What are the essential elements of a valid contract?",
    a: [
      "Offer, acceptance, and consideration (bargained‑for exchange).",
      "Mutual assent and sufficiently definite terms; capacity of parties; lawful subject matter.",
      "Comply with Statute of Frauds where required (e.g., real estate transfers; contracts not performable within one year; suretyship; sale of goods ≥ $500 under the UCC).",
      "No valid defenses (fraud, duress, mistake, illegality, unconscionability).",
    ].join(" "),
    tags: ["contracts", "consideration", "statute of frauds"],
  },
  {
    id: "ip-protection",
    q: "How does intellectual property law protect inventions and creative works?",
    a: [
      "Patents protect inventions for limited terms and grant exclusive rights to make/use/sell in exchange for public disclosure.",
      "Copyright protects original works of authorship fixed in a tangible medium and grants exclusive rights to reproduce/distribute/perform.",
      "Trademarks protect source identifiers (names, logos) to prevent consumer confusion and can last indefinitely with use/renewal.",
      "Trade secrets protect valuable confidential information maintained with reasonable secrecy; protection lasts while secrecy persists.",
    ].join(" "),
    tags: ["patent", "copyright", "trademark", "trade secret"],
  },
  {
    id: "tenant-rights",
    q: "What rights does a tenant have under a lease agreement?",
    a: [
      "Typical tenant rights include an implied warranty of habitability and a covenant of quiet enjoyment.",
      "Landlords generally must give reasonable notice before entry (emergencies excepted) and follow anti‑retaliation/anti‑discrimination laws.",
      "Security deposits must be handled and returned per statute with required accounting.",
      "Before eviction, tenants usually receive statutory notice and process protections; some jurisdictions allow repair‑and‑deduct or limited rent withholding for serious defects.",
    ].join(" "),
    tags: ["landlord-tenant", "habitability", "quiet enjoyment", "deposit"],
  },
  // Exam / practice hypotheticals (IRAC-style summaries)
  {
    id: "offer-revocation",
    q: "A offers to sell his car to B for $10,000. Before B accepts, A sells the car to C. Can B enforce the contract?",
    a: [
      "Issue: Whether a contract formed before the offer was revoked.",
      "Rule: An offer is revocable any time before acceptance unless it is an option (or otherwise irrevocable, e.g., a UCC firm offer).",
      "Analysis: A sold to C before B accepted, which revoked the offer. Without an option or irrevocability, no contract formed. Promissory estoppel is unlikely absent reasonable detrimental reliance.",
      "Conclusion: B generally cannot enforce.",
    ].join(" "),
    tags: ["contracts", "offer", "revocation", "acceptance"],
  },
  {
    id: "warrantless-search",
    q: "Police conducted a search of D’s house without a warrant and found illegal drugs. Can this evidence be used in court?",
    a: [
      "Issue: Admissibility of evidence from a warrantless home search.",
      "Rule: Home searches without a warrant are presumptively unreasonable; evidence is excluded unless an exception applies.",
      "Analysis: Exceptions include consent, exigent circumstances, plain view (from a lawful vantage), search incident to lawful arrest (limited), protective sweep, probation/parole conditions, good‑faith reliance, and inevitable discovery.",
      "Conclusion: If no exception applies, the evidence (and fruits) is likely suppressed.",
    ].join(" "),
    tags: ["criminal procedure", "fourth amendment", "exclusionary rule"],
  },
  {
    id: "retaliation-labor",
    q: "Company X fired Employee Y after Y reported unsafe working conditions. Discuss the legal implications under labor law.",
    a: [
      "Issue: Whether the termination was unlawful retaliation.",
      "Rule: Retaliation for reporting safety concerns is generally prohibited (e.g., OSHA §11(c) and state whistleblower laws). Elements: protected activity, adverse action, causal connection.",
      "Analysis: If Y shows protected activity and causation, remedies can include reinstatement, back pay, and damages; strict filing deadlines apply. NLRA protections may apply for concerted activity.",
      "Conclusion: Termination for safety reporting is likely unlawful retaliation.",
    ].join(" "),
    tags: ["labor", "osha", "whistleblower", "retaliation"],
  },
  {
    id: "defamation-remedies",
    q: "What remedies are available in tort law if someone suffers defamation?",
    a: [
      "Damages can include general/compensatory, special (economic), and punitive (often requiring actual malice).",
      "Retraction statutes may mitigate damages if a timely correction is issued.",
      "Equitable relief is limited due to prior restraint concerns, though post‑judgment takedown orders may be available.",
      "Public officials/figures must prove actual malice.",
    ].join(" "),
    tags: ["torts", "defamation", "remedies", "actual malice"],
  },
  {
    id: "clickwrap-enforceability",
    q: "Analyze whether an online agreement with a clickwrap contract is enforceable.",
    a: [
      "Clickwrap agreements are generally enforceable when users receive clear, conspicuous notice and must affirmatively assent (e.g., checkbox or 'I agree') with accessible terms.",
      "Courts consider procedural/substantive unconscionability and the conspicuousness of key terms (e.g., arbitration/class‑action waiver) and require a record of assent.",
      "Browsewrap (passive) terms are less likely to be enforced than clickwrap.",
    ].join(" "),
    tags: ["contracts", "online", "clickwrap", "arbitration"],
  },
  {
    id: "constitutional-overview",
    q: "What is constitutional law?",
    a: [
      "Constitutional law sets the structure of government (separation of powers and federalism) and protects individual rights against government action.",
      "Key doctrines include judicial review, incorporation of the Bill of Rights against the states, justiciability limits (standing, ripeness, mootness, political questions), and levels of scrutiny.",
      "Rights analysis often applies strict scrutiny (compelling interest, narrowly tailored), intermediate scrutiny (important interest, substantially related), or rational basis (legitimate interest, rationally related).",
      "Common subjects: speech and expression, due process and equal protection, religion clauses, search and seizure (through the 14th Amendment), and state action requirements.",
    ].join(" "),
    tags: ["constitutional", "fundamental rights", "scrutiny", "federalism", "separation of powers"],
  },
  {
    id: "contract-overview",
    q: "What is contract law?",
    a: [
      "Contract law governs enforceable promises—formation (offer, acceptance, consideration), enforceability limits (capacity, illegality, unconscionability), and interpretation of terms.",
      "Writing requirements can apply (Statute of Frauds), and parol evidence rules may limit use of prior/extrinsic terms.",
      "Performance and breach issues include conditions, substantial performance, anticipatory repudiation, and cure.",
      "Remedies include expectation damages, reliance, restitution, equitable remedies (specific performance, injunction) when damages are inadequate, and mitigation duties.",
    ].join(" "),
    tags: ["contracts", "formation", "remedies", "interpretation", "statute of frauds"],
  },
  {
    id: "corporate-business-overview",
    q: "What is corporate or business law?",
    a: [
      "Business law covers entity formation and governance (sole proprietorships, partnerships, LLCs, corporations) and allocates risk via limited liability and fiduciary duties.",
      "Corporate governance addresses the board, officers, shareholder rights, fiduciary duties of care and loyalty, and business‑judgment deference.",
      "Transactions implicate securities compliance, disclosure/anti‑fraud rules, and M&A processes (including appraisal rights and fairness duties).",
      "Commercial operations often involve agency/authority, contracts (UCC for goods), employment, IP, and regulatory compliance.",
    ].join(" "),
    tags: ["corporate", "business", "fiduciary duty", "securities", "governance"],
  },
  {
    id: "property-family-overview",
    q: "What is property and family law?",
    a: [
      "Property law addresses acquisition and ownership (possession, finders, adverse possession), estates and future interests, landlord‑tenant, servitudes, and land transactions/recording.",
      "Family law covers marriage, divorce, custody/visitation, child/spousal support, and property division (community property vs. equitable distribution), with the child’s best interests as a central standard.",
      "Both areas are heavily statutory and jurisdiction‑specific; procedural protections and notice requirements are common across topics (e.g., eviction, custody changes).",
    ].join(" "),
    tags: ["property", "landlord-tenant", "family", "custody", "support"],
  },
  {
    id: "international-overview",
    q: "What is international law?",
    a: [
      "International law includes public international law (relations among states and international organizations) and private international law (conflicts of law, jurisdiction, and recognition/enforcement across borders).",
      "Sources include treaties, customary international law, general principles, and persuasive decisions/scholarship.",
      "Common topics: treaty interpretation and reservations, sovereign immunity, human rights obligations, jurisdiction (territoriality, nationality), and cross‑border judgment/award enforcement.",
    ].join(" "),
    tags: ["international", "treaties", "customary law", "conflicts of law", "jurisdiction"],
  },
  {
    id: "criminal-law-overview",
    q: "What is criminal law? Tell me about criminal laws.",
    a: [
      "Criminal law defines conduct prohibited by society and establishes penalties for violations. Key areas include:",
      "• Elements: Most crimes require actus reus (voluntary act/omission), mens rea (mental state—intent, knowledge, recklessness, negligence), and causation (actual and proximate).",
      "• Mental States: Purposely, knowingly, recklessly, negligently (Model Penal Code § 2.02).",
      "• Defenses: Self-defense/defense of others, necessity, duress, insanity (M'Naghten, irresistible impulse, Model Penal Code tests), intoxication (voluntary vs. involuntary), mistake of fact/law.",
      "• Inchoate Crimes: Attempt (substantial step + intent), conspiracy (agreement + intent + overt act in some jurisdictions), solicitation.",
      "• Accomplice Liability: One who aids, abets, or encourages with intent is liable as a principal.",
      "• Common Offenses: Murder (intentional/premeditated or felony murder), manslaughter (voluntary with adequate provocation, involuntary reckless/negligent), assault, battery, robbery, burglary, larceny, theft, fraud.",
      "• Constitutional Protections: Fourth Amendment (search/seizure), Fifth Amendment (self-incrimination, double jeopardy, due process), Sixth Amendment (counsel, speedy trial, confrontation), Eighth Amendment (cruel and unusual punishment).",
    ].join(" "),
    tags: ["criminal", "mens rea", "actus reus", "defenses", "procedure", "constitutional"],
  },
  {
    id: "criminal-procedure",
    q: "What is criminal procedure?",
    a: [
      "Criminal procedure governs how the state prosecutes crimes:",
      "• Arrest and Search: Fourth Amendment requires probable cause for arrest; warrantless searches are presumptively unreasonable unless an exception applies (consent, exigent circumstances, search incident to arrest, plain view, automobile exception, stop-and-frisk).",
      "• Interrogation: Miranda warnings required for custodial interrogation; voluntary statements outside custody are admissible; right to counsel attaches at critical stages after formal charges.",
      "• Exclusionary Rule: Evidence from illegal searches/seizures or coerced confessions is suppressed; fruit of the poisonous tree doctrine extends to derivative evidence unless independent source, inevitable discovery, or attenuation applies.",
      "• Charging: Prosecutor decides charges; grand jury indictment required for federal felonies (Fifth Amendment); information sufficient in many states.",
      "• Pretrial: Preliminary hearing, discovery, motions to suppress; bail (Eighth Amendment—not excessive).",
      "• Trial Rights: Speedy and public trial, impartial jury, confrontation of witnesses, compulsory process, counsel (Sixth Amendment); proof beyond a reasonable doubt.",
      "• Post-Conviction: Sentencing (within statutory limits, proportionality), appeal, habeas corpus for constitutional challenges.",
    ].join(" "),
    tags: ["criminal procedure", "miranda", "fourth amendment", "exclusionary rule", "trial rights"],
  },
  {
    id: "tort-law-overview",
    q: "What is tort law?",
    a: [
      "Tort law provides civil remedies for wrongful harm:",
      "• Intentional Torts: Battery (harmful/offensive contact with intent), assault (intent to cause apprehension of imminent contact), false imprisonment, IIED (extreme and outrageous conduct + severe distress), trespass to land/chattels, conversion.",
      "• Negligence: Duty (reasonable care; special duties for professionals, landowners, common carriers), breach (reasonableness under circumstances), causation (actual 'but-for' + proximate/foreseeability), damages (compensatory, economic, non-economic). Defenses: contributory/comparative negligence, assumption of risk.",
      "• Strict Liability: Abnormally dangerous activities, wild animals, product defects (manufacturing, design, warning—under Restatement (Third) risk-utility or consumer-expectation tests).",
      "• Defamation: False statement of fact published to third party causing reputational harm; public figures must prove actual malice (N.Y. Times v. Sullivan).",
      "• Privacy Torts: Intrusion upon seclusion, public disclosure of private facts, false light, appropriation of name/likeness.",
      "• Economic Torts: Fraud/misrepresentation (material misrepresentation + scienter + justifiable reliance + damages), interference with contract/prospective advantage.",
      "• Damages: Compensatory (make plaintiff whole), punitive (deter egregious conduct), nominal; mitigation duty applies.",
    ].join(" "),
    tags: ["torts", "negligence", "intentional torts", "strict liability", "defamation", "damages"],
  },
  {
    id: "constitutional-rights",
    q: "What are constitutional rights?",
    a: [
      "The U.S. Constitution protects individual liberties against government action:",
      "• First Amendment: Free speech (content-based restrictions get strict scrutiny; content-neutral time/place/manner restrictions get intermediate scrutiny; obscenity, incitement, fighting words, true threats unprotected), free exercise (generally neutral laws of general applicability survive), establishment clause (Lemon test, endorsement test, coercion test).",
      "• Due Process (5th/14th): Procedural—notice and hearing before deprivation of life/liberty/property (Mathews v. Eldridge balancing); Substantive—fundamental rights (marriage, procreation, contraception, family relations, right to refuse treatment) get strict scrutiny; rational basis for other liberty interests.",
      "• Equal Protection (14th): Suspect classifications (race, national origin) get strict scrutiny; quasi-suspect (gender, legitimacy) get intermediate scrutiny; all others get rational basis. Affirmative action is subject to strict scrutiny.",
      "• Second Amendment: Individual right to bear arms (District of Columbia v. Heller); reasonable regulations permitted.",
      "• Fourth Amendment: Protects against unreasonable searches/seizures; probable cause for warrant; exclusionary rule.",
      "• Fifth Amendment: Self-incrimination, double jeopardy, grand jury, due process, takings (just compensation for public use).",
      "• Sixth Amendment: Speedy trial, public trial, impartial jury, confrontation, compulsory process, counsel.",
      "• Eighth Amendment: No excessive bail/fines, no cruel and unusual punishment (proportionality; death penalty limited).",
    ].join(" "),
    tags: ["constitutional", "first amendment", "due process", "equal protection", "bill of rights"],
  },
  {
    id: "contract-formation",
    q: "How is a contract formed?",
    a: [
      "Contract formation requires:",
      "• Offer: Manifestation of present intent to be bound with definite and certain terms communicated to the offeree. Revocable unless option (consideration) or firm offer (UCC § 2-205—merchant, signed writing, up to 3 months).",
      "• Acceptance: Mirror image rule (common law—acceptance must match offer exactly; counteroffer is rejection); mailbox rule (acceptance effective upon dispatch if proper medium); UCC § 2-207 (additional/different terms in acceptance may become part of contract between merchants unless material or objected to).",
      "• Consideration: Bargained-for exchange; legal detriment or benefit; past consideration insufficient; modification under common law requires new consideration, but UCC § 2-209 allows good-faith modification without consideration.",
      "• Mutual Assent: Meeting of the minds; objective standard.",
      "• Capacity: Minors, mentally incapacitated persons may void contracts (with exceptions for necessaries).",
      "• Legality: Illegal contracts are void or unenforceable; public policy may bar enforcement (e.g., exculpatory clauses for gross negligence, unconscionable terms).",
      "• Statute of Frauds: Certain contracts must be in writing—real estate, not performable within one year, marriage consideration, suretyship, UCC sale of goods ≥ $500 (now $5,000 under amended UCC). Part performance, promissory estoppel, or merchant's confirmatory memo may satisfy.",
    ].join(" "),
    tags: ["contracts", "offer", "acceptance", "consideration", "statute of frauds", "formation"],
  },
  {
    id: "corporate-governance",
    q: "What is corporate governance?",
    a: [
      "Corporate governance allocates power and duties among directors, officers, and shareholders:",
      "• Board of Directors: Manages business affairs; elected by shareholders; may delegate to officers but retains oversight duty. Must act with care (informed decisions, reasonable inquiry) and loyalty (no conflicts, corporate opportunity doctrine, fair dealing). Business judgment rule presumes directors acted properly unless gross negligence or bad faith.",
      "• Officers: Day-to-day management; appointed by board; owe same fiduciary duties.",
      "• Shareholders: Elect directors, approve fundamental changes (mergers, dissolution, charter amendments), inspect books, sue derivatively for corporate wrongs. Limited liability—not personally liable for corporate debts.",
      "• Derivative vs. Direct Suits: Derivative vindicates corporate rights (board demand or futility required); direct vindicates individual shareholder rights.",
      "• Fundamental Changes: Merger/consolidation, asset sale, dissolution require board approval + shareholder vote; dissenting shareholders may have appraisal rights for fair value. Interested transactions must satisfy entire fairness standard (fair dealing + fair price) unless approved by disinterested directors/shareholders or ratified.",
      "• Close Corporations: Shareholder agreements, restrictions on transfer, fiduciary duties among shareholders (some jurisdictions).",
      "• Piercing the Veil: Courts disregard limited liability if undercapitalization, commingling funds, failure to observe formalities, fraud/injustice.",
    ].join(" "),
    tags: ["corporate", "governance", "fiduciary duty", "business judgment rule", "shareholders", "piercing veil"],
  },
  {
    id: "property-estates",
    q: "What are property estates and interests?",
    a: [
      "Property law recognizes various present and future interests:",
      "• Fee Simple Absolute: Infinite duration, freely alienable, devisable, descendible.",
      "• Life Estate: Measured by life of grantee or third party; ends at death; life tenant has duty not to commit waste.",
      "• Fee Tail: Historically passed to lineal descendants; largely abolished.",
      "• Fee Simple Defeasible: Fee simple determinable (automatic termination on condition; grantor retains possibility of reverter), fee simple subject to condition subsequent (grantor has right of entry), fee simple subject to executory limitation (shifts to third party).",
      "• Future Interests: Reversion (follows life estate or term of years if no other disposition), remainder (vested or contingent; follows natural end of prior estate), executory interest (divesting or springing).",
      "• Rule Against Perpetuities: No interest is valid unless it must vest, if at all, within 21 years after a life in being at creation. Applies to contingent remainders, executory interests, vested remainders subject to open, class gifts. Does not apply to reversions, possibilities of reverter, rights of entry.",
      "• Concurrent Estates: Joint tenancy (right of survivorship; four unities—time, title, interest, possession; severance destroys), tenancy in common (default; no survivorship), tenancy by the entirety (married couples; creditor protections).",
    ].join(" "),
    tags: ["property", "estates", "future interests", "rule against perpetuities", "concurrent ownership"],
  },
  {
    id: "family-law-overview",
    q: "What is family law?",
    a: [
      "Family law governs marriage, divorce, children, and support:",
      "• Marriage: Contract + status; requirements include capacity (age, mental), consent (no fraud/duress), no legal impediment (prior marriage, consanguinity). Common-law marriage recognized in some jurisdictions if cohabitation + holding out + intent.",
      "• Divorce: No-fault (irreconcilable differences, separation period) or fault (adultery, cruelty, abandonment). Jurisdiction requires domicile.",
      "• Property Division: Community property states—50/50 split of community property acquired during marriage; separate property retained. Equitable distribution states—fair allocation considering factors (duration, contributions, earning capacity, etc.).",
      "• Spousal Support (Alimony): Temporary, rehabilitative, or permanent; factors include need, ability to pay, standard of living, duration, contributions. Modifiable on material change.",
      "• Child Custody: Legal (decision-making) and physical (residence); sole or joint. Best interests standard considers child's wishes (if mature), stability, parental fitness, domestic violence, sibling unity.",
      "• Child Support: Both parents have duty; guideline calculations based on income and custody time; modifiable on substantial change; enforceable across states (UIFSA).",
      "• Adoption: Terminates biological parents' rights; consent or involuntary termination (abuse, neglect, abandonment) required.",
    ].join(" "),
    tags: ["family", "divorce", "custody", "support", "property division", "marriage"],
  },
  {
    id: "international-law-overview",
    q: "What is international law?",
    a: [
      "International law governs relations among states and international actors:",
      "• Sources: Treaties (Vienna Convention on the Law of Treaties), customary international law (general practice + opinio juris), general principles, judicial decisions (ICJ), scholarly writings.",
      "• Treaties: Binding agreements; reservations allowed unless incompatible with object/purpose; interpretation under Vienna Convention (ordinary meaning, context, object/purpose; preparatory work if ambiguous).",
      "• Customary Law: Widespread state practice + belief it is legally required (opinio juris); persistent objector may avoid new custom.",
      "• State Responsibility: Breach of international obligation triggers duty to cease, provide assurances, make reparation (restitution, compensation, satisfaction). Countermeasures allowed.",
      "• Jurisdiction: Territorial (acts within borders), nationality (acts by/against nationals), protective (threats to security), universal (piracy, genocide, crimes against humanity, torture).",
      "• Sovereign Immunity: Foreign states generally immune from suit (Foreign Sovereign Immunities Act exceptions—commercial activity, waiver, expropriation, torts in U.S.).",
      "• International Organizations: UN (Security Council binding resolutions), WTO (dispute settlement), ICC (individual criminal responsibility).",
      "• Human Rights: Universal Declaration, ICCPR, ICESCR, regional treaties (ECHR, IACHR); enforcement varies.",
      "• Conflict of Laws: Choice of law (most significant relationship, governmental interest analysis), jurisdiction (personal, subject matter), recognition/enforcement of judgments (full faith and credit, comity, public policy).",
    ].join(" "),
    tags: ["international", "treaties", "customary law", "jurisdiction", "sovereign immunity", "human rights"],
  },
]

// very small token overlap scorer
const STOP = new Set([
  "the",
  "a",
  "an",
  "and",
  "or",
  "of",
  "to",
  "in",
  "on",
  "for",
  "with",
  "is",
  "are",
  "was",
  "were",
  "be",
  "by",
  "as",
  "at",
  "that",
  "this",
  "it",
  "its",
  "their",
  "his",
  "her",
  "what",
  "how",
  "does",
  "do",
  "under",
  "into",
  "from",
  "about",
  "after",
])

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .filter((w) => !STOP.has(w))
}

function overlapScore(a: string, b: string): number {
  const A = new Set(tokenize(a))
  const B = new Set(tokenize(b))
  let inter = 0
  for (const w of A) if (B.has(w)) inter++
  const union = A.size + B.size - inter || 1
  return inter / union
}

export function findBestAnswer(question: string): { answer: string; matchId?: string; score: number } {
  let best = { answer: "", matchId: undefined as string | undefined, score: 0 }
  for (const entry of qa) {
    const s = overlapScore(question, entry.q)
    if (s > best.score) best = { answer: entry.a, matchId: entry.id, score: s }
  }
  const threshold = 0.25
  if (best.score >= threshold) return best
  return {
    answer:
      "I couldn’t confidently match your question to a prepared explanation. Please rephrase, or ask about: civil vs. criminal law, double jeopardy, contract elements, IP protection, tenant rights, or exam hypotheticals (offer revocation, warrantless search, retaliation, defamation remedies, clickwrap).",
    score: best.score,
  }
}

export const disclaimer =
  "Disclaimer: This response is general information only and not legal advice. For advice, consult a licensed attorney in your jurisdiction."
