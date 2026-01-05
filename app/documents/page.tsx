"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  FileText,
  Upload,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Download,
  ArrowLeft,
  Zap,
  Shield,
  TrendingUp,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { DocumentUploader } from "@/components/document-uploader"
import { DocumentList } from "@/components/document-list"

interface AnalysisResult {
  id: string
  fileName: string
  fileType: string
  uploadDate: string
  status: "analyzing" | "completed" | "error"
  riskScore: number
  keyFindings: string[]
  recommendations: string[]
  clauses: {
    type: string
    content: string
    risk: "low" | "medium" | "high"
    suggestion?: string
  }[]
}

export default function DocumentAnalysis() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([
    {
      id: "1",
      fileName: "Employment_Agreement_Johnson.pdf",
      fileType: "Employment Contract",
      uploadDate: "2024-01-15",
      status: "completed",
      riskScore: 75,
      keyFindings: [
        "Non-compete clause extends beyond reasonable geographic scope",
        "Termination notice period is below industry standard",
        "Intellectual property assignment clause is comprehensive",
        "Compensation structure lacks performance incentives",
      ],
      recommendations: [
        "Consider negotiating geographic limitations in non-compete clause",
        "Request extension of termination notice period to 30 days",
        "Review IP assignment scope for personal projects exclusion",
      ],
      clauses: [
        {
          type: "Non-Compete",
          content: "Employee agrees not to engage in competing business within 50 miles for 2 years...",
          risk: "high",
          suggestion: "Geographic scope may be too broad and duration excessive",
        },
        {
          type: "Confidentiality",
          content: "Employee shall maintain confidentiality of all proprietary information...",
          risk: "low",
        },
        {
          type: "Termination",
          content: "Either party may terminate with 14 days written notice...",
          risk: "medium",
          suggestion: "Consider requesting 30-day notice period",
        },
      ],
    },
  ])
  const [selectedAnalysis, setSelectedAnalysis] = useState<AnalysisResult | null>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUploadedFiles((prev) => [...prev, ...files])

    // Simulate analysis process
    files.forEach((file) => {
      const newAnalysis: AnalysisResult = {
        id: Date.now().toString(),
        fileName: file.name,
        fileType: "Contract",
        uploadDate: new Date().toISOString().split("T")[0],
        status: "analyzing",
        riskScore: 0,
        keyFindings: [],
        recommendations: [],
        clauses: [],
      }

      setAnalysisResults((prev) => [...prev, newAnalysis])

      // Simulate completion after 3 seconds
      setTimeout(() => {
        setAnalysisResults((prev) =>
          prev.map((result) =>
            result.id === newAnalysis.id
              ? { ...result, status: "completed" as const, riskScore: Math.floor(Math.random() * 40) + 60 }
              : result,
          ),
        )
      }, 3000)
    })
  }

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-destructive"
    if (score >= 60) return "text-yellow-600"
    return "text-green-600"
  }

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  if (selectedAnalysis) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setSelectedAnalysis(null)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Documents
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Document Analysis</h1>
                <p className="text-sm text-muted-foreground">{selectedAnalysis.fileName}</p>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Analysis Overview */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className={`text-4xl font-bold ${getRiskColor(selectedAnalysis.riskScore)}`}>
                      {selectedAnalysis.riskScore}%
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">Overall Risk Score</p>
                    <Progress value={selectedAnalysis.riskScore} className="mt-4" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Document Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Type:</span>
                    <span className="text-sm font-medium">{selectedAnalysis.fileType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Analyzed:</span>
                    <span className="text-sm font-medium">{selectedAnalysis.uploadDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status:</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Complete
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Eye className="h-4 w-4 mr-2" />
                  View PDF
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Detailed Analysis */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="findings" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="findings">Key Findings</TabsTrigger>
                  <TabsTrigger value="clauses">Clause Analysis</TabsTrigger>
                  <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
                </TabsList>

                <TabsContent value="findings" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Key Findings</CardTitle>
                      <CardDescription>Important insights discovered in the document</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedAnalysis.keyFindings.map((finding, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                            <Zap className="h-5 w-5 text-accent mt-0.5" />
                            <p className="text-sm">{finding}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="clauses" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Clause Analysis</CardTitle>
                      <CardDescription>Detailed review of contract clauses and terms</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedAnalysis.clauses.map((clause, index) => (
                          <div key={index} className="border border-border rounded-lg p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium">{clause.type}</h4>
                              <Badge variant={getRiskBadgeVariant(clause.risk)}>{clause.risk} risk</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{clause.content}</p>
                            {clause.suggestion && (
                              <Alert>
                                <AlertTriangle className="h-4 w-4" />
                                <AlertDescription className="text-sm">{clause.suggestion}</AlertDescription>
                              </Alert>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="recommendations" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recommendations</CardTitle>
                      <CardDescription>Suggested actions and improvements</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedAnalysis.recommendations.map((recommendation, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 p-3 rounded-lg bg-accent/5 border border-accent/20"
                          >
                            <TrendingUp className="h-5 w-5 text-accent mt-0.5" />
                            <p className="text-sm">{recommendation}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Document Analysis</h1>
                <p className="text-sm text-muted-foreground">AI-powered contract review and analysis</p>
              </div>
            </div>
            <Link href="#upload">
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Upload Document
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Upload Section */}
        <Card id="upload" className="mb-8">
          <CardHeader>
            <CardTitle>Upload Documents for Analysis</CardTitle>
            <CardDescription>Upload contracts, agreements, and legal documents for AI-powered analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <DocumentUploader
              onUploaded={(res) => {
                const newAnalysis = {
                  id: Date.now().toString(),
                  fileName: res.name,
                  fileType: "Contract",
                  uploadDate: new Date().toISOString().split("T")[0],
                  status: "analyzing" as const,
                  riskScore: 0,
                  keyFindings: [],
                  recommendations: [],
                  clauses: [],
                }
                setAnalysisResults((prev) => [newAnalysis, ...prev])
                setTimeout(() => {
                  setAnalysisResults((prev) =>
                    prev.map((a) =>
                      a.id === newAnalysis.id
                        ? { ...a, status: "completed" as const, riskScore: Math.floor(Math.random() * 40) + 60 }
                        : a,
                    ),
                  )
                }, 2500)
              }}
            />
            <p className="mt-3 text-xs text-muted-foreground">
              Supported types: PDF, DOC, DOCX, TXT, RTF, MD. Files are stored under documents/.
            </p>
          </CardContent>
        </Card>

        {/* Uploaded Files list from Blob */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Uploaded Files</CardTitle>
            <CardDescription>Recently uploaded documents</CardDescription>
          </CardHeader>
          <CardContent>
            <DocumentList />
          </CardContent>
        </Card>

        {/* Analysis Results */}
        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>Your analyzed documents and their risk assessments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analysisResults.map((result) => (
                <div
                  key={result.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => result.status === "completed" && setSelectedAnalysis(result)}
                >
                  <div className="flex items-center gap-4">
                    <FileText className="h-8 w-8 text-accent" />
                    <div>
                      <h4 className="font-medium">{result.fileName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {result.fileType} • {result.uploadDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {result.status === "analyzing" && (
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground animate-spin" />
                        <span className="text-sm text-muted-foreground">Analyzing...</span>
                      </div>
                    )}

                    {result.status === "completed" && (
                      <>
                        <div className="text-right">
                          <div className={`text-lg font-bold ${getRiskColor(result.riskScore)}`}>
                            {result.riskScore}%
                          </div>
                          <p className="text-xs text-muted-foreground">Risk Score</p>
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Complete
                        </Badge>
                      </>
                    )}

                    {result.status === "error" && (
                      <Badge variant="destructive">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        Error
                      </Badge>
                    )}
                  </div>
                </div>
              ))}

              {analysisResults.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No documents analyzed yet</h3>
                  <p className="text-sm text-muted-foreground">
                    Upload your first document to get started with AI-powered analysis
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
