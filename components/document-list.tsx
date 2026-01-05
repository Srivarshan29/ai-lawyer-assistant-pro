"use client"

import useSWR from "swr"

type Doc = {
  url: string
  pathname: string
  size: number
  uploadedAt?: string
  contentType?: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function DocumentList() {
  const { data, error, isLoading, mutate } = useSWR<{ documents: Doc[] }>("/api/blob/list", fetcher, {
    revalidateOnFocus: false,
  })

  if (isLoading) return <p className="text-sm text-muted-foreground">Loading documents…</p>
  if (error) return <p className="text-sm text-red-600">Failed to load documents.</p>

  const docs = data?.documents ?? []

  if (!docs.length) {
    return <p className="text-sm text-muted-foreground">No documents uploaded yet.</p>
  }

  return (
    <div className="mt-4 space-y-3">
      {docs.map((d) => (
        <div key={d.pathname} className="flex items-center justify-between rounded-md border p-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{d.pathname.replace(/^documents\//, "")}</p>
            <p className="text-xs text-muted-foreground">
              {(d.size / 1024).toFixed(1)} KB • {d.contentType || "document"}
            </p>
          </div>
          <a
            href={d.url}
            className="text-sm text-primary underline underline-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            View
          </a>
        </div>
      ))}
    </div>
  )
}
