"use client"

import type React from "react"
import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

type UploadResult = {
  ok: boolean
  name: string
  size: number
  contentType: string
  pathname: string
  url?: string
}

export function DocumentUploader({
  onUploaded,
  accept = ".pdf,.doc,.docx,.txt,.rtf,.md",
}: {
  onUploaded?: (result: UploadResult) => void
  accept?: string
}) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return
      const file = files[0]

      setIsUploading(true)
      setProgress(10)

      try {
        const data = new FormData()
        data.set("file", file)

        // Use XHR to get upload progress
        const xhr = new XMLHttpRequest()
        xhr.open("POST", "/api/upload")

        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            const pct = Math.min(95, Math.round((e.loaded / e.total) * 100))
            setProgress(pct)
          }
        }

        const result: Promise<UploadResult> = new Promise((resolve, reject) => {
          xhr.onreadystatechange = () => {
            if (xhr.readyState === XMLHttpRequest.DONE) {
              try {
                const json = JSON.parse(xhr.responseText)
                if (xhr.status >= 200 && xhr.status < 300) resolve(json)
                else reject(new Error(json?.error || "Upload failed"))
              } catch (e) {
                reject(new Error("Invalid response from server"))
              }
            }
          }
          xhr.onerror = () => reject(new Error("Network error"))
        })

        xhr.send(data)
        const json = await result
        setProgress(100)
        onUploaded?.(json)
      } catch (e) {
        // swallow; in real app, show toast
        setProgress(0)
      } finally {
        setIsUploading(false)
        setTimeout(() => setProgress(0), 800)
      }
    },
    [onUploaded],
  )

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  const onBrowse = () => {
    inputRef.current?.click()
  }

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files)
    // reset value to allow reselecting same file
    e.currentTarget.value = ""
  }

  return (
    <Card className="border-dashed">
      <CardContent className="p-4">
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          className={cn(
            "flex flex-col items-center justify-center gap-3 rounded-md border-2 border-dashed p-6 text-center",
            isDragging ? "bg-muted/50" : "bg-background",
          )}
          aria-label="Upload legal documents by dragging and dropping files"
        >
          <p className="text-sm text-muted-foreground text-pretty">Drag & drop a document here, or</p>
          <div className="flex items-center gap-2">
            <Button type="button" onClick={onBrowse}>
              Choose file
            </Button>
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={onInputChange}
              className="sr-only"
              aria-label="Choose a document to upload"
            />
            <span className="text-xs text-muted-foreground">Accepted: {accept}</span>
          </div>

          {isUploading && (
            <div className="mt-3 w-full max-w-xs">
              <Progress value={progress} aria-label="Upload progress" />
              <p className="mt-1 text-xs text-muted-foreground">Uploading… {progress}%</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
