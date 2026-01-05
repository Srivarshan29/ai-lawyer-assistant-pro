"use client"

import type React from "react"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"

type Client = {
  id: string
  name: string
  email?: string
  phone?: string
  notes?: string
  createdAt: string
}

const STORAGE_KEY = "ai-lawyer-clients"

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([])
  const [filter, setFilter] = useState("")
  const [draft, setDraft] = useState<Partial<Client>>({})
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setClients(JSON.parse(raw))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients))
    } catch {}
  }, [clients])

  function resetDraft() {
    setDraft({})
    setEditingId(null)
  }

  function onAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.name) return
    const c: Client = {
      id: crypto.randomUUID(),
      name: draft.name!,
      email: draft.email?.trim() || undefined,
      phone: draft.phone?.trim() || undefined,
      notes: draft.notes?.trim() || undefined,
      createdAt: new Date().toISOString(),
    }
    setClients((arr) => [c, ...arr])
    resetDraft()
  }

  function onUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!editingId || !draft.name) return
    setClients((arr) => arr.map((c) => (c.id === editingId ? { ...c, ...draft, name: draft.name! } : c)))
    resetDraft()
  }

  function onEdit(c: Client) {
    setEditingId(c.id)
    setDraft({ name: c.name, email: c.email, phone: c.phone, notes: c.notes })
  }

  function onDelete(id: string) {
    if (!confirm("Delete this client?")) return
    setClients((arr) => arr.filter((c) => c.id !== id))
    if (editingId === id) resetDraft()
  }

  const filtered = useMemo(() => {
    const q = filter.toLowerCase()
    if (!q) return clients
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.email?.toLowerCase().includes(q) ?? false) ||
        (c.phone?.toLowerCase().includes(q) ?? false),
    )
  }, [clients, filter])

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Clients</h1>
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          Back to Dashboard
        </Link>
      </header>

      <section className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="border rounded-lg p-4">
          <h2 className="text-sm font-medium mb-3">{editingId ? "Edit Client" : "Add Client"}</h2>
          <form onSubmit={editingId ? onUpdate : onAdd} className="grid gap-3">
            <div className="grid gap-1.5">
              <label htmlFor="name" className="text-sm">
                Name
              </label>
              <input
                id="name"
                required
                className="h-10 px-3 rounded-md border bg-background"
                value={draft.name || ""}
                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                placeholder="Jane Doe"
              />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="email" className="text-sm">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="h-10 px-3 rounded-md border bg-background"
                value={draft.email || ""}
                onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
                placeholder="jane@example.com"
              />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="phone" className="text-sm">
                Phone
              </label>
              <input
                id="phone"
                className="h-10 px-3 rounded-md border bg-background"
                value={draft.phone || ""}
                onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value }))}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="notes" className="text-sm">
                Notes
              </label>
              <textarea
                id="notes"
                rows={3}
                className="px-3 py-2 rounded-md border bg-background"
                value={draft.notes || ""}
                onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
                placeholder="Matter type, deadlines, preferences…"
              />
            </div>
            <div className="flex items-center gap-2">
              <button type="submit" className="h-10 px-4 rounded-md bg-blue-600 text-white">
                {editingId ? "Update" : "Add Client"}
              </button>
              {editingId && (
                <button type="button" className="h-10 px-4 rounded-md border" onClick={resetDraft}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="border rounded-lg p-4">
          <h2 className="text-sm font-medium mb-3">Search</h2>
          <input
            aria-label="Search clients"
            className="h-10 px-3 w-full rounded-md border bg-background"
            placeholder="Filter by name, email, or phone…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <p className="text-xs text-muted-foreground mt-2">Total: {filtered.length}</p>
        </div>
      </section>

      <section className="border rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-muted/40 text-left">
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Phone</th>
              <th className="px-4 py-2">Created</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2">{c.email || "-"}</td>
                <td className="px-4 py-2">{c.phone || "-"}</td>
                <td className="px-4 py-2">{new Date(c.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <button className="text-blue-600 hover:underline" onClick={() => onEdit(c)}>
                      Edit
                    </button>
                    <button className="text-red-600 hover:underline" onClick={() => onDelete(c.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">
                  No clients yet. Add your first client using the form above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  )
}
