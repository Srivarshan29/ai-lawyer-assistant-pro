"use client"

import { useMemo, useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  FileText,
  Sparkles,
  ArrowLeft,
  Download,
  Eye,
  CheckCircle,
  FileCheck,
  Clipboard,
  RotateCcw,
} from "lucide-react"

type Template = {
  id: string
  name: string
  category: "Employment" | "Business" | "Real Estate" | "General"
  description: string
  fields: { key: string; label: string; placeholder?: string }[]
  boilerplate: string
}

const TEMPLATES: Template[] = [
  {
    id: "nda",
    name: "Non-Disclosure Agreement (NDA)",
    category: "Business",
    description: "Mutual NDA suitable for general business discussions.",
    fields: [
      { key: "partyA", label: "Party A" },
      { key: "partyB", label: "Party B" },
      { key: "effectiveDate", label: "Effective Date", placeholder: "YYYY-MM-DD" },
      { key: "term", label: "Term (months)" },
      { key: "jurisdiction", label: "Governing Law / Jurisdiction" },
    ],
    boilerplate:
      "This Mutual Non-Disclosure Agreement (the “Agreement”) is entered into as of {{effectiveDate}} by and between {{partyA}} and {{partyB}}. The parties agree that confidential information disclosed between them shall be used solely for the purpose of evaluating a potential business relationship and shall not be disclosed to any third party for {{term}} months. This Agreement shall be governed by the laws of {{jurisdiction}}.",
  },
  {
    id: "employment",
    name: "Employment Agreement (Basic)",
    category: "Employment",
    description: "Simple employment agreement with key terms.",
    fields: [
      { key: "employer", label: "Employer" },
      { key: "employee", label: "Employee" },
      { key: "startDate", label: "Start Date", placeholder: "YYYY-MM-DD" },
      { key: "salary", label: "Salary" },
      { key: "jurisdiction", label: "Governing Law / Jurisdiction" },
    ],
    boilerplate:
      "This Employment Agreement is made effective {{startDate}} between {{employer}} and {{employee}}. Employee will receive compensation of {{salary}} subject to applicable withholdings. The employment relationship is at-will unless otherwise stated herein. This Agreement is governed by the laws of {{jurisdiction}}.",
  },
  {
    id: "services",
    name: "Services Agreement",
    category: "Business",
    description: "Independent contractor services agreement.",
    fields: [
      { key: "client", label: "Client" },
      { key: "contractor", label: "Contractor" },
      { key: "scope", label: "Scope Summary" },
      { key: "rate", label: "Rate" },
      { key: "jurisdiction", label: "Governing Law / Jurisdiction" },
    ],
    boilerplate:
      "This Services Agreement is entered into by and between {{client}} and {{contractor}}. Contractor shall provide the services described as: {{scope}}. Fees: {{rate}}. Each party shall comply with applicable laws and keep the other party’s confidential information confidential. Governing law: {{jurisdiction}}.",
  },
]

const EXTRA_TEMPLATE: Template = {
  id: "lease",
  name: "Residential Lease (Basic)",
  category: "Real Estate",
  description: "Simple residential lease agreement between landlord and tenant.",
  fields: [
    { key: "landlord", label: "Landlord" },
    { key: "tenant", label: "Tenant" },
    { key: "property", label: "Property Address" },
    { key: "startDate", label: "Lease Start", placeholder: "YYYY-MM-DD" },
    { key: "endDate", label: "Lease End", placeholder: "YYYY-MM-DD" },
    { key: "rent", label: "Monthly Rent" },
    { key: "jurisdiction", label: "Governing Law / Jurisdiction" },
  ],
  boilerplate:
    "This Residential Lease Agreement is made between {{landlord}} (Landlord) and {{tenant}} (Tenant) for the property located at {{property}}. The lease commences {{startDate}} and ends {{endDate}}. Tenant agrees to pay monthly rent of {{rent}}. Both parties agree to comply with applicable laws. Governing law: {{jurisdiction}}.",
}

function fillBoilerplate(template: Template, values: Record<string, string>) {
  return template.boilerplate.replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] || `{{${key}}}`)
}

export default function FormsGeneratorPage() {
  const templates = useMemo(() => [...TEMPLATES, EXTRA_TEMPLATE], [])
  const [activeTab, setActiveTab] = useState<"library" | "builder" | "preview">("library")
  const [selectedId, setSelectedId] = useState<string>("nda")
  const selectedTemplate = useMemo(
    () => templates.find((t) => t.id === selectedId) || templates[0],
    [selectedId, templates],
  )

  const [values, setValues] = useState<Record<string, string>>({})
  const [aiPrompt, setAiPrompt] = useState<string>(
    "Create an NDA suitable for a 6-month evaluation with mutual obligations and California governing law.",
  )
  const [aiGenerating, setAiGenerating] = useState<boolean>(false)
  const [preview, setPreview] = useState<string>("")
  const [fileName, setFileName] = useState<string>("")

  const STORAGE_KEY = "legalai:form-generator"
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const saved = JSON.parse(raw)
      if (saved.selectedId) setSelectedId(saved.selectedId)
      if (saved.values) setValues(saved.values)
      if (saved.preview) setPreview(saved.preview)
      if (saved.activeTab) setActiveTab(saved.activeTab)
      if (typeof saved.aiPrompt === "string") setAiPrompt(saved.aiPrompt)
      if (typeof saved.fileName === "string") setFileName(saved.fileName)
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    const payload = { selectedId, values, preview, activeTab, aiPrompt, fileName }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      // ignore
    }
  }, [selectedId, values, preview, activeTab, aiPrompt, fileName])

  useEffect(() => {
    if (fileName) return
    const defaultName = `${selectedTemplate.name.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}`
    setFileName(defaultName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTemplate.id])

  const handleValueChange = (key: string, v: string) => {
    setValues((prev) => ({ ...prev, [key]: v }))
  }

  const generateFromTemplate = () => {
    const doc = fillBoilerplate(selectedTemplate, values)
    setPreview(doc)
    setActiveTab("preview")
  }

  const generateWithAI = () => {
    setAiGenerating(true)
    setTimeout(() => {
      const synthesized =
        `Title: ${selectedTemplate.name}\n\n` +
        `AI-Generated Draft (summary based on your prompt):\n` +
        `- Context: ${aiPrompt}\n` +
        `- Parties/Key Terms merged from fields: ` +
        selectedTemplate.fields.map((f) => `${f.label} = ${values[f.key] || "(not set)"}`).join(", ") +
        `\n\n` +
        fillBoilerplate(selectedTemplate, values)
      setPreview(synthesized)
      setActiveTab("preview")
      setAiGenerating(false)
    }, 900)
  }

  const exportAsTxt = () => {
    const content = preview || fillBoilerplate(selectedTemplate, values)
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${fileName || selectedTemplate.name.replace(/\s+/g, "_")}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportAsDoc = () => {
    const content = preview || fillBoilerplate(selectedTemplate, values)
    const blob = new Blob([content], { type: "application/msword;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${fileName || selectedTemplate.name.replace(/\s+/g, "_")}.doc`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = async () => {
    try {
      const text = preview || fillBoilerplate(selectedTemplate, values)
      await navigator.clipboard.writeText(text)
    } catch {
      // noop
    }
  }

  const resetBuilder = () => {
    setValues({})
    setPreview("")
    setActiveTab("library")
    setFileName("")
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground text-balance">Legal Form Generator</h1>
              <p className="text-sm text-muted-foreground">Templates, AI drafting, and instant preview</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="library">Template Library</TabsTrigger>
            <TabsTrigger value="builder">Builder</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="library" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Templates
                </CardTitle>
                <CardDescription>Select a starting point by area of law</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setSelectedId(t.id)
                        setValues({})
                        setPreview("")
                        setActiveTab("builder")
                      }}
                      className="text-left border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-foreground">{t.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">{t.description}</p>
                        </div>
                        <Badge variant="secondary">{t.category}</Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="builder" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>{selectedTemplate.name}</CardTitle>
                  <CardDescription>Fill out key terms; you can also draft with AI and then edit</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedTemplate.fields.map((f) => (
                      <div key={f.key} className="space-y-1">
                        <label htmlFor={f.key} className="text-sm text-muted-foreground">
                          {f.label}
                        </label>
                        <Input
                          id={f.key}
                          placeholder={f.placeholder || ""}
                          value={values[f.key] || ""}
                          onChange={(e) => handleValueChange(f.key, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Button onClick={generateFromTemplate}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Use Fields
                    </Button>
                    <Button variant="outline" className="bg-transparent" onClick={() => setActiveTab("preview")}>
                      <Eye className="h-4 w-4 mr-2" />
                      Quick Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Draft with AI
                  </CardTitle>
                  <CardDescription>Describe goals, risks, or special clauses</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="min-h-[140px]"
                    placeholder="e.g., A mutual NDA for a 6-month pilot; exclude pre-existing IP; California venue."
                  />
                  <Button onClick={generateWithAI} className="mt-3" disabled={aiGenerating}>
                    <Sparkles className="h-4 w-4 mr-2" />
                    {aiGenerating ? "Generating..." : "Generate with AI"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Document Preview</CardTitle>
                <CardDescription>Review and export your document</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-3 max-w-md">
                  <label htmlFor="fileName" className="text-sm text-muted-foreground">
                    File Name (no extension)
                  </label>
                  <Input
                    id="fileName"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder={`${selectedTemplate.name.replace(/\s+/g, "_")}_${new Date()
                      .toISOString()
                      .slice(0, 10)}`}
                  />
                </div>
                <Textarea
                  className="min-h-[320px] font-mono"
                  value={preview || fillBoilerplate(selectedTemplate, values)}
                  onChange={(e) => setPreview(e.target.value)}
                />
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Button onClick={exportAsTxt}>
                    <Download className="h-4 w-4 mr-2" />
                    Export .txt
                  </Button>
                  <Button onClick={exportAsDoc} variant="secondary">
                    <Download className="h-4 w-4 mr-2" />
                    Export .doc
                  </Button>
                  <Button variant="outline" className="bg-transparent" onClick={() => window.print()}>
                    <FileCheck className="h-4 w-4 mr-2" />
                    Print / Save PDF
                  </Button>
                  <Button
                    variant="outline"
                    className="bg-transparent"
                    onClick={copyToClipboard}
                    title="Copy to clipboard"
                  >
                    <Clipboard className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="destructive" onClick={resetBuilder} title="Clear all fields and draft">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Disclaimer: This generator provides general templates and does not constitute legal advice. Review and
                  adapt to your jurisdiction and circumstances.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
