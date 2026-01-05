"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"

type Finding = { id: string; issue: string; severity: "low" | "medium" | "high"; details: string }

export default function CompliancePage() {
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [risk, setRisk] = useState<number | null>(null)
  const [findings, setFindings] = useState<Finding[]>([])
  const [error, setError] = useState<string | null>(null)

  async function onCheck(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setRisk(null)
    setFindings([])
    try {
      const res = await fetch("/api/compliance/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      })
      if (!res.ok) throw new Error(await res.text())
      const data = (await res.json()) as { riskScore: number; findings: Finding[] }
      setRisk(data.riskScore)
      setFindings(data.findings)
    } catch (err: any) {
      setError(typeof err?.message === "string" ? err.message : "Compliance check failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Compliance Check</h1>
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          Back to Dashboard
        </Link>
      </header>

      <form onSubmit={onCheck} className="border rounded-lg p-4 space-y-3">
        <label htmlFor="compliance-text" className="text-sm font-medium">
          Text or policy to analyze
        </label>
        <textarea
          id="compliance-text"
          rows={8}
          className="w-full px-3 py-2 rounded-md border bg-background"
          placeholder="Paste policy or content for review…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex items-center gap-3">
          <button className="h-10 px-4 rounded-md bg-blue-600 text-white" disabled={loading}>
            {loading ? "Checking…" : "Run Check"}
          </button>
          {error && <span className="text-sm text-red-600">{error}</span>}
        </div>
      </form>

      {risk !== null && (
        <section className="mt-6 grid gap-4">
          <div className="border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium">Risk Score</h2>
              <span className="text-sm">{risk}/100</span>
            </div>
            <div className="mt-3 h-3 w-full rounded-full bg-muted">
              <div
                className={`h-3 rounded-full ${risk >= 70 ? "bg-red-600" : risk >= 40 ? "bg-yellow-500" : "bg-green-600"}`}
                style={{ width: `${risk}%` }}
                aria-label="Risk score bar"
              />
            </div>
          </div>

          <div className="border rounded-lg p-4">
            <h2 className="text-sm font-medium mb-3">Findings</h2>
            {findings.length === 0 && <p className="text-sm text-muted-foreground">No issues detected.</p>}
            <ul className="grid gap-3">
              {findings.map((f) => (
                <li key={f.id} className="border rounded-md p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{f.issue}</p>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        f.severity === "high"
                          ? "bg-red-100 text-red-700"
                          : f.severity === "medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-700"
                      }`}
                    >
                      {f.severity}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{f.details}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  )
}
