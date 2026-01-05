"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"

type Result = {
  id: string
  title: string
  citation: string
  court: string
  date: string
  summary: string
  highlights: string[]
  url: string
}

export default function ResearchPage() {
  const [query, setQuery] = useState("")
  const [jurisdiction, setJurisdiction] = useState<"federal" | "state" | "any">("any")
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<Result[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function onSearch(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)
    try {
      const res = await fetch("/api/research/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, jurisdiction: jurisdiction === "any" ? undefined : jurisdiction, from, to }),
      })
      if (!res.ok) throw new Error(await res.text())
      const data = (await res.json()) as { results: Result[] }
      setResults(data.results)
    } catch (err: any) {
      setError(typeof err?.message === "string" ? err.message : "Search failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-balance">Legal Research</h1>
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          Back to Dashboard
        </Link>
      </header>

      <section className="mb-6">
        <p className="text-sm text-muted-foreground">
          Search case law, statutes, and regulations. Results include summaries and citations for quick review.
        </p>
      </section>

      <form onSubmit={onSearch} className="border rounded-lg p-4 mb-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="query" className="text-sm font-medium">
              Query
            </label>
            <input
              id="query"
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-10 px-3 rounded-md border bg-background"
              placeholder="e.g. consideration in contract modification"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="jurisdiction" className="text-sm font-medium">
              Jurisdiction
            </label>
            <select
              id="jurisdiction"
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value as any)}
              className="h-10 px-3 rounded-md border bg-background"
            >
              <option value="any">Any</option>
              <option value="federal">Federal</option>
              <option value="state">State</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="from" className="text-sm font-medium">
              From
            </label>
            <input
              id="from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="h-10 px-3 rounded-md border bg-background"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="to" className="text-sm font-medium">
              To
            </label>
            <input
              id="to"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="h-10 px-3 rounded-md border bg-background"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="h-10 px-4 rounded-md bg-blue-600 text-white disabled:opacity-50"
            aria-busy={loading}
          >
            {loading ? "Searching..." : "Search"}
          </button>
          {error && <span className="text-sm text-red-600">{error}</span>}
        </div>
      </form>

      {results && (
        <section className="space-y-4">
          {results.map((r) => (
            <article key={r.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-pretty">{r.title}</h2>
                <span className="text-xs text-muted-foreground">{r.date}</span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {r.citation} • {r.court}
              </div>
              <p className="mt-3 text-sm">{r.summary}</p>
              <ul className="mt-3 grid gap-2">
                {r.highlights.map((h, i) => (
                  <li key={i} className="text-sm">
                    • {h}
                  </li>
                ))}
              </ul>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-blue-600 text-sm hover:underline"
              >
                View source
              </a>
            </article>
          ))}
          {results.length === 0 && <p className="text-sm text-muted-foreground">No results found.</p>}
        </section>
      )}
    </main>
  )
}
