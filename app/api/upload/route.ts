import { NextResponse } from "next/server"
import { put } from "@vercel/blob"

// Accepts multipart/form-data with a "file" field.
export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Store under documents/{originalName}. In production, consider adding a unique suffix.
    const blob = await put(`documents/${file.name}`, file, {
      access: "public", // set to "private" + add signed download endpoint if you need strict access control
    })

    return NextResponse.json(
      {
        ok: true,
        name: file.name,
        size: file.size,
        contentType: file.type,
        pathname: blob.pathname,
        url: blob.url,
      },
      { status: 200 },
    )
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? "Upload failed" }, { status: 500 })
  }
}
