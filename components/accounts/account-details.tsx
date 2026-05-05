'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Building2,
  DollarSign,
  Users,
  Globe,
  Calendar,
  Cpu,
  Sparkles,
  FileText,
  Activity,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Account } from '@/types'

interface AccountDetailsProps {
  account: Account
  className?: string
}

export function AccountDetails({ account, className }: AccountDetailsProps) {
  const firmographics = [
    { label: 'Industry', value: account.industry, icon: Building2 },
    { label: 'Revenue', value: account.revenue || 'N/A', icon: DollarSign },
    { label: 'Employees', value: account.employeeCount.toLocaleString(), icon: Users },
    { label: 'Location', value: account.location || 'N/A', icon: Globe },
  ]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className={cn('space-y-6', className)}>
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="sources">Sources</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Firmographics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                Firmographics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {firmographics.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <item.icon className="h-3.5 w-3.5" />
                      {item.label}
                    </p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Scores Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-muted-foreground" />
                Score Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overall Lead Score</span>
                  <span className="font-semibold">{account.leadScore}/100</span>
                </div>
                <Progress value={account.leadScore} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">ICP Fit Score</span>
                  <span className="font-semibold">{account.icpFitScore}%</span>
                </div>
                <Progress value={account.icpFitScore} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Intent Strength</span>
                  <span className="font-semibold">{account.intentStrength}%</span>
                </div>
                <Progress value={account.intentStrength} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Technographics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Cpu className="h-4 w-4 text-muted-foreground" />
                Tech Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {account.technographics.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Key Dates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Added</p>
                  <p className="font-medium">{formatDate(account.createdAt)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Last Updated</p>
                  <p className="font-medium">{formatDate(account.updatedAt)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Last Activity</p>
                  <p className="font-medium">{formatDate(account.lastActivityDate)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-primary" />
                AI-Enriched Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="font-medium">High buying intent detected</p>
                    <p className="text-sm text-muted-foreground">
                      This account has visited your pricing page 5 times in the last week and downloaded 2 case studies. The decision maker has also engaged with your LinkedIn content.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-xs">
                        AI Generated
                      </Badge>
                      <span>Confidence: 92%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-success/10 p-2">
                    <Users className="h-4 w-4 text-success" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="font-medium">Hiring signal detected</p>
                    <p className="text-sm text-muted-foreground">
                      {account.companyName} is currently hiring for 3 roles related to your solution area, indicating potential budget and priority for your product.
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-xs">
                        AI Generated
                      </Badge>
                      <span>Confidence: 88%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-muted-foreground" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    type: 'visit',
                    title: 'Visited pricing page',
                    time: '2 hours ago',
                    details: 'Spent 4 minutes on page',
                  },
                  {
                    type: 'download',
                    title: 'Downloaded case study',
                    time: '1 day ago',
                    details: 'Enterprise Success Story PDF',
                  },
                  {
                    type: 'email',
                    title: 'Opened email',
                    time: '3 days ago',
                    details: 'Q1 Product Update',
                  },
                  {
                    type: 'enrichment',
                    title: 'Data enriched',
                    time: '5 days ago',
                    details: 'Updated from ZoomInfo',
                  },
                ].map((activity, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                    <div className="flex-1">
                      <p className="font-medium">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.details}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sources" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4 text-muted-foreground" />
                Data Sources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {account.sources.map((source, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{source.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Last synced: {formatDate(source.lastSync)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-xs',
                          source.confidence >= 90
                            ? 'border-success/30 bg-success/10 text-success'
                            : source.confidence >= 70
                              ? 'border-warning/30 bg-warning/10 text-warning'
                              : 'border-muted text-muted-foreground'
                        )}
                      >
                        {source.confidence}% confidence
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
