import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { text } = await req.json().catch(() => ({}))
  if (!text || typeof text !== "string") {
    return NextResponse.json({ error: "Missing text" }, { status: 400 })
  }

  const findings: { id: string; issue: string; severity: "low" | "medium" | "high"; details: string }[] = []
  const lower = text.toLowerCase()

  if (/(ssn|social security)/.test(lower)) {
    findings.push({
      id: "f-ssn",
      issue: "PII reference (SSN)",
      severity: "high",
      details: "Mentions Social Security Numbers. Ensure proper redaction and handling.",
    })
  }
  if (/(credit card|cvv|payment card)/.test(lower)) {
    findings.push({
      id: "f-pci",
      issue: "Payment card data",
      severity: "high",
      details: "Potential PCI-related data. Avoid storing sensitive payment details.",
    })
  }
  if (/(hipaa|phi|protected health)/.test(lower)) {
    findings.push({
      id: "f-hipaa",
      issue: "Health data",
      severity: "medium",
      details: "Mentions PHI. Ensure HIPAA-aligned safeguards if applicable.",
    })
  }
  if (/(child|minor)/.test(lower)) {
    findings.push({
      id: "f-coppa",
      issue: "Children data",
      severity: "medium",
      details: "References to minors. Consider COPPA and parental consent requirements.",
    })
  }
  if (/(consent|opt[- ]?out|opt[- ]?in)/.test(lower) === false) {
    findings.push({
      id: "f-consent",
      issue: "Missing consent language",
      severity: "low",
      details: "Consider clarifying consent, disclosure, and opt-out mechanisms.",
    })
  }

  const base = 20
  const risk =
    base + findings.reduce((acc, f) => acc + (f.severity === "high" ? 30 : f.severity === "medium" ? 15 : 8), 0)
  const riskScore = Math.min(100, risk)

  return NextResponse.json({ riskScore, findings })
}
