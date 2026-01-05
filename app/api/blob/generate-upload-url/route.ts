import { NextResponse } from "next/server"
import { generateUploadUrl } from "@vercel/blob"

export async function POST(request: Request) {
  try {
    const { filename, contentType } = await request.json()

    // Basic validation
    if (!filename || !contentType) {
      return NextResponse.json({ error: "Missing filename or contentType" }, { status: 400 })
    }

    // You can switch access: 'private' for sensitive docs
    const { url, token } = await generateUploadUrl({
      access: "public",
      // Keep documents organized
      pathname: `documents/${Date.now()}-${filename}`,
      // Optional: limit allowed content types
      allowedContentTypes: [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ],
      contentType,
    })

    return NextResponse.json({ url, token })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? "Failed to generate upload URL" }, { status: 500 })
  }
}
