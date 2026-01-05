import { findBestAnswer, disclaimer } from "@/lib/qa"

export const maxDuration = 30

const SYSTEM_PROMPT = `You are an expert AI Legal Assistant with deep knowledge across all areas of law including:
- Constitutional Law (rights, scrutiny levels, federalism, separation of powers)
- Contract Law (formation, breach, remedies, UCC, Statute of Frauds)
- Corporate & Business Law (entities, governance, fiduciary duties, securities)
- Property & Family Law (estates, landlord-tenant, custody, support)
- International Law (treaties, jurisdiction, conflicts of law)
- Criminal Law & Procedure (elements, defenses, constitutional protections)
- Torts (negligence, strict liability, intentional torts, damages)
- Civil Procedure (jurisdiction, pleading, discovery, summary judgment)

When answering:
1. Provide clear, structured explanations with relevant legal principles and sections
2. Use IRAC format (Issue, Rule, Analysis, Conclusion) for hypotheticals
3. Cite general legal doctrines and frameworks (e.g., "Under the Fourth Amendment..." or "The Blockburger test...")
4. Give jurisdiction-agnostic guidance unless asked for specific state/federal law
5. Include practical context and examples where helpful
6. Always end with: "Disclaimer: This response is general information only and not legal advice. For advice, consult a licensed attorney in your jurisdiction."

Be thorough, precise, and professional.`

export async function POST(req: Request) {
  const url = new URL(req.url)
  const plan = url.searchParams.get("plan") ?? "free"
  const FREE_LIMIT = Number(process.env.FREE_CHAT_LIMIT ?? "2000")

  const { messages }: { messages: Array<{ role: string; content: string }> } = await req.json()

  const lastUserMessage = messages.findLast((m) => m.role === "user")
  if (!lastUserMessage) {
    return new Response(JSON.stringify({ reply: "No message provided.", truncated: false, limit: FREE_LIMIT }), {
      headers: { "Content-Type": "application/json" },
    })
  }

  const { answer } = findBestAnswer(lastUserMessage.content)
  let reply = `${answer}\n\n${disclaimer}`

  const truncated = plan !== "pro" && reply.length > FREE_LIMIT
  if (truncated) {
    reply = reply.slice(0, FREE_LIMIT) + "… [truncated]"
  }

  return new Response(
    JSON.stringify({
      reply,
      truncated,
      limit: FREE_LIMIT,
    }),
    { headers: { "Content-Type": "application/json" } },
  )
}
