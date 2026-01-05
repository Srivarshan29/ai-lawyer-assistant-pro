import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { query, jurisdiction, from, to } = await req.json().catch(() => ({}))
  if (!query) return NextResponse.json({ error: "Missing query" }, { status: 400 })

  const now = new Date().toISOString().slice(0, 10)
  const sample = [
    {
      id: "r1",
      title: "Acme Corp. v. Smith",
      citation: "123 F.3d 456 (9th Cir. 2019)",
      court: jurisdiction === "state" ? "State Appellate Court" : "Ninth Circuit",
      date: from || "2019-06-12",
      summary: `AI summary: This case discusses ${query} and clarifies standards applied by the court.`,
      highlights: [
        "Sets out a two-part test relevant to your query",
        "Explains burden of proof and standard of review",
      ],
      url: "https://example.com/case/acme-v-smith",
    },
    {
      id: "r2",
      title: "Doe v. Widget Co.",
      citation: "89 F. Supp. 3d 12 (S.D.N.Y. 2020)",
      court: "S.D.N.Y.",
      date: to || "2020-03-03",
      summary: `AI summary: The court analyzes ${query} with emphasis on policy considerations.`,
      highlights: ["Highlights policy rationale", "Distinguishes prior precedent"],
      url: "https://example.com/case/doe-v-widget",
    },
    {
      id: "r3",
      title: "In re Contoso",
      citation: "456 U.S. 789 (1982)",
      court: "U.S. Supreme Court",
      date: now,
      summary: `AI summary: Foundational authority touching on ${query}.`,
      highlights: ["Foundational principle", "Citations to follow-on cases"],
      url: "https://example.com/case/in-re-contoso",
    },
  ]

  return NextResponse.json({ results: sample })
}
