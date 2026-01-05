import { NextResponse } from "next/server"
import { list } from "@vercel/blob"

export async function GET() {
  try {
    const { blobs } = await list({ prefix: "documents/" })
    // Return minimal fields used by UI
    const docs = blobs.map((b) => ({
      url: b.url,
      pathname: b.pathname,
      size: b.size,
      uploadedAt: b.uploadedAt,
      contentType: b.contentType,
    }))
    return NextResponse.json({ documents: docs })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? "Failed to list documents" }, { status: 500 })
  }
}
