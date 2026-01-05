"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  truncated?: boolean
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I can provide general legal information across Constitutional, Contract, Corporate, Property, Family, International, Criminal, and Tort law. How can I help today?",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    const q = input.trim()
    if (!q || loading) return

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: q }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })) }),
      })
      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.reply,
          truncated: data.truncated,
        },
      ])
    } catch (err) {
      console.error(err)
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">AI Legal Assistant</h1>
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          Back to Dashboard
        </Link>
      </header>

      <section aria-live="polite" className="border rounded-lg p-4 h-[60vh] overflow-y-auto bg-background">
        {messages.map((m) => (
          <div key={m.id} className={`mb-3 ${m.role === "user" ? "text-right" : "text-left"}`}>
            <div
              className={`inline-block rounded-lg px-3 py-2 text-sm max-w-[85%] ${
                m.role === "user" ? "bg-blue-600 text-white" : "bg-muted"
              } whitespace-pre-wrap`}
            >
              {m.content}
            </div>
            {m.truncated && (
              <div className="text-xs text-muted-foreground mt-1">
                Reply truncated to Free plan limit.{" "}
                <Link href="/pricing" className="underline">
                  Upgrade to Pro
                </Link>{" "}
                for full responses.
              </div>
            )}
          </div>
        ))}
        {loading && <p className="text-sm text-muted-foreground">Assistant is typing…</p>}
      </section>

      <form onSubmit={handleSend} className="mt-3 flex items-center gap-2">
        <Input
          aria-label="Your question"
          placeholder="Ask about civil vs. criminal, contracts, IP, tenant rights, etc."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <Button type="submit" disabled={loading}>
          Send
        </Button>
      </form>

      <p className="mt-2 text-xs text-muted-foreground">
        Free plan: up to 2,000 characters per reply.{" "}
        <Link href="/pricing" className="underline">
          Upgrade to Pro
        </Link>{" "}
        for longer, detailed responses.
      </p>

      <p className="mt-3 text-xs text-muted-foreground">
        Disclaimer: This chat provides general information only and is not legal advice. For advice, consult a licensed
        attorney in your jurisdiction.
      </p>
    </main>
  )
}
