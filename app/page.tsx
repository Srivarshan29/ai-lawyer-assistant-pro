import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  FileText,
  Search,
  Users,
  MessageSquare,
  FileCheck,
  Scale,
  Clock,
  TrendingUp,
  AlertCircle,
  Plus,
  BookOpen,
} from "lucide-react"
import { DocumentUploader } from "@/components/document-uploader"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Scale className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">LegalAI Assistant</h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                Pro Plan
              </Badge>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Case
              </Button>
              <Link href="/pricing">
                <Button size="sm" variant="outline" className="bg-transparent">
                  View Plans
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Cases</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">24</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Documents Analyzed</CardTitle>
              <FileCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">156</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +8% from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Research Queries</CardTitle>
              <Search className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">89</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +23% from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Time Saved</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">47h</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {/* Document Analysis */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <FileText className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Document Analysis</CardTitle>
                  <CardDescription>AI-powered contract review and analysis</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Upload contracts, agreements, and legal documents for instant AI analysis and risk assessment.
              </p>
              <Link href="/documents">
                <Button className="w-full bg-transparent" variant="outline">
                  Analyze Document
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Legal Research */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Search className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Legal Research</CardTitle>
                  <CardDescription>Case law and statute research assistant</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Search through millions of cases, statutes, and legal precedents with AI-powered insights.
              </p>
              <Link href="/research">
                <Button className="w-full bg-transparent" variant="outline">
                  Start Research
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Client Management */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Client Management</CardTitle>
                  <CardDescription>Organize cases and client information</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Manage client relationships, case timelines, and important deadlines in one place.
              </p>
              <Link href="/clients">
                <Button variant="outline" className="bg-transparent w-full">
                  View Clients
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* AI Chat Assistant */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <MessageSquare className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">AI Chat Assistant</CardTitle>
                  <CardDescription>Get instant legal guidance and answers</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Ask legal questions and get AI-powered responses based on current law and precedents.
              </p>
              <Link href="/chat">
                <Button className="w-full bg-transparent" variant="outline">
                  Start Chat
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Legal Forms */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <FileCheck className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Legal Forms</CardTitle>
                  <CardDescription>Generate custom legal documents</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Create contracts, agreements, and legal forms tailored to your specific needs.
              </p>
              <Link href="/forms">
                <Button variant="outline" className="bg-transparent w-full">
                  Generate Form
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Compliance Checker */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <AlertCircle className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Compliance Check</CardTitle>
                  <CardDescription>Verify regulatory compliance</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Check documents and processes against current regulations and compliance requirements.
              </p>
              <Link href="/compliance">
                <Button className="w-full bg-transparent" variant="outline">
                  Run Check
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Plans & Pricing */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Scale className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Plans & Pricing</CardTitle>
                  <CardDescription>Unlock Pro features and priority support</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground mb-4 list-disc pl-5 space-y-1">
                <li>Larger uploads and more storage</li>
                <li>Advanced research with filters & citations</li>
                <li>AI Chat with longer responses</li>
                <li>Compliance reports and exports</li>
              </ul>
              <Link href="/pricing">
                <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">Upgrade to Pro</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Answers */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <BookOpen className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Quick Answers</CardTitle>
                  <CardDescription>Curated legal explanations & IRAC practice</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Browse clear, jurisdiction‑agnostic answers to general questions and exam hypotheticals.
              </p>
              <Link href="/qa">
                <Button className="w-full bg-transparent" variant="outline">
                  Open Quick Answers
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-2 mb-8">
          <CardHeader>
            <CardTitle>Quick Upload</CardTitle>
            <CardDescription>Upload a document right from your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <DocumentUploader />
              <div className="rounded-md border p-4">
                <p className="text-sm text-muted-foreground mb-3">
                  After uploading, view and analyze your documents in the Documents section.
                </p>
                <Link href="/documents">
                  <Button variant="outline" className="bg-transparent w-full">
                    Go to Documents
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest actions and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <FileText className="h-5 w-5 text-accent" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Contract Analysis Completed</p>
                  <p className="text-xs text-muted-foreground">Employment Agreement - Johnson vs. TechCorp</p>
                </div>
                <Badge variant="secondary">2 min ago</Badge>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <Search className="h-5 w-5 text-accent" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Research Query Processed</p>
                  <p className="text-xs text-muted-foreground">Intellectual Property precedents in California</p>
                </div>
                <Badge variant="secondary">15 min ago</Badge>
              </div>

              <div className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <Users className="h-5 w-5 text-accent" />
                <div className="flex-1">
                  <p className="text-sm font-medium">New Client Added</p>
                  <p className="text-xs text-muted-foreground">Sarah Mitchell - Personal Injury Case</p>
                </div>
                <Badge variant="secondary">1 hour ago</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
