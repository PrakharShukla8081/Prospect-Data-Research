import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { StatCard } from '@/components/dashboard/stat-card'
import { AccountList } from '@/components/dashboard/account-list'
import { InsightCard } from '@/components/dashboard/insight-card'
import { CampaignGrid } from '@/components/dashboard/campaign-grid'
import { Button } from '@/components/ui/button'
import {
  TrendingUp,
  Building2,
  Sparkles,
  DollarSign,
  Plus,
} from 'lucide-react'
import type { Metadata } from 'next'
import type { Account, AIInsight, TopMover, Campaign, User } from '@/types'

export const metadata: Metadata = {
  title: 'Dashboard - Beno',
  description: 'Your prospect research dashboard',
}

// Sample data - In production, this would come from your API/database
const currentUser: User = {
  id: '1',
  email: 'rajat@beno.io',
  name: 'Rajat Sharma',
  role: 'sales',
}

const stats = [
  {
    id: '1',
    title: 'Sales-Ready',
    value: '6',
    subtitle: '+3 today',
    iconName: 'trending-up',
  },
  {
    id: '2',
    title: 'My Accounts',
    value: '18',
    subtitle: '12 active',
    iconName: 'building',
  },
  {
    id: '3',
    title: 'AI Insights',
    value: '24',
    subtitle: 'new',
    iconName: 'sparkles',
  },
  {
    id: '4',
    title: 'Pipeline Value',
    value: '$1.2M',
    subtitle: '+8% MoM',
    iconName: 'dollar',
  },
]

const salesReadyAccounts: Account[] = [
  {
    id: '1',
    companyName: 'Lumen Labs',
    industry: 'SaaS',
    employeeCount: 500,
    revenue: '$50M - $100M',
    location: 'San Francisco, CA',
    leadScore: 76,
    icpFitScore: 88,
    intentStrength: 85,
    status: 'sales-ready',
    tags: ['Funding announced', 'Visited pricing page'],
    technographics: ['Salesforce', 'HubSpot', 'AWS'],
    lastActivityDate: '2024-01-15',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-15', confidence: 95 }],
  },
  {
    id: '2',
    companyName: 'Northwind Cloud',
    industry: 'Fintech',
    employeeCount: 150,
    revenue: '$10M - $50M',
    location: 'New York, NY',
    leadScore: 98,
    icpFitScore: 82,
    intentStrength: 90,
    status: 'sales-ready',
    tags: ['Hiring for Data role', 'Funding announced'],
    technographics: ['Slack', 'Notion', 'GCP'],
    lastActivityDate: '2024-01-14',
    createdAt: '2024-01-02',
    updatedAt: '2024-01-14',
    sources: [{ name: 'Apollo', lastSync: '2024-01-14', confidence: 88 }],
  },
  {
    id: '3',
    companyName: 'Helios Pay',
    industry: 'E-commerce',
    employeeCount: 2000,
    revenue: '$100M - $500M',
    location: 'Chicago, IL',
    leadScore: 92,
    icpFitScore: 90,
    intentStrength: 75,
    status: 'sales-ready',
    tags: ['Visited pricing page', 'Published RFP'],
    technographics: ['SAP', 'Oracle', 'Azure'],
    lastActivityDate: '2024-01-13',
    createdAt: '2024-01-03',
    updatedAt: '2024-01-13',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-13', confidence: 92 }],
  },
  {
    id: '4',
    companyName: 'Quanta AI',
    industry: 'Logistics',
    employeeCount: 75,
    revenue: '$5M - $10M',
    location: 'Boston, MA',
    leadScore: 89,
    icpFitScore: 72,
    intentStrength: 88,
    status: 'sales-ready',
    tags: ['Funding announced', 'Visited pricing page'],
    technographics: ['AWS', 'Databricks'],
    lastActivityDate: '2024-01-12',
    createdAt: '2024-01-04',
    updatedAt: '2024-01-12',
    sources: [{ name: 'Apollo', lastSync: '2024-01-12', confidence: 85 }],
  },
  {
    id: '5',
    companyName: 'Mosaic Commerce',
    industry: 'Manufacturing',
    employeeCount: 300,
    revenue: '$20M - $50M',
    location: 'Austin, TX',
    leadScore: 99,
    icpFitScore: 85,
    intentStrength: 92,
    status: 'sales-ready',
    tags: ['Hiring for Data role', 'Published RFP'],
    technographics: ['Salesforce', 'SAP'],
    lastActivityDate: '2024-01-11',
    createdAt: '2024-01-05',
    updatedAt: '2024-01-11',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-11', confidence: 90 }],
  },
  {
    id: '6',
    companyName: 'Kestrel Bank',
    industry: 'SaaS',
    employeeCount: 200,
    revenue: '$15M - $30M',
    location: 'Seattle, WA',
    leadScore: 80,
    icpFitScore: 78,
    intentStrength: 80,
    status: 'sales-ready',
    tags: ['Funding announced', 'Visited pricing page'],
    technographics: ['AWS', 'Stripe'],
    lastActivityDate: '2024-01-10',
    createdAt: '2024-01-06',
    updatedAt: '2024-01-10',
    sources: [{ name: 'Apollo', lastSync: '2024-01-10', confidence: 87 }],
  },
]

const featuredInsight: AIInsight = {
  id: '1',
  title: '7 Fintech accounts in APAC just announced Series B funding.',
  message:
    'Strong signal for outbound — historically converts 3.2× better.',
  priority: 'high',
  createdAt: '2024-01-15',
  type: 'Trend detected',
  aiConfidence: 92,
}

const topMovers: TopMover[] = [
  {
    id: '1',
    companyName: 'Mosaic Commerce',
    scoreChange: 12,
    reason: 'Multiple pricing page visits',
  },
  {
    id: '2',
    companyName: 'Cobalt Security',
    scoreChange: 12,
    reason: 'Downloaded 3 case studies',
  },
  {
    id: '3',
    companyName: 'Loop Fitness',
    scoreChange: 12,
    reason: 'Hiring signal detected',
  },
  {
    id: '4',
    companyName: 'Umbra Print',
    scoreChange: 12,
    reason: 'New funding round',
  },
]

const recentCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Q2 APAC Outbound',
    code: 'CMP-01',
    status: 'active',
    sent: 1250,
    openRate: 32,
    clickRate: 8,
    conversionRate: 3.2,
    createdAt: '2024-01-01',
    segment: { id: '1', name: 'Enterprise Accounts', accountCount: 150, createdBy: '1', isShared: true, filters: [], createdAt: '2024-01-01' },
  },
  {
    id: '2',
    name: 'Fintech CTO Warmup',
    code: 'CMP-02',
    status: 'active',
    sent: 875,
    openRate: 28,
    clickRate: 6,
    conversionRate: 2.1,
    createdAt: '2024-01-05',
    segment: { id: '2', name: 'SaaS Companies', accountCount: 200, createdBy: '1', isShared: false, filters: [], createdAt: '2024-01-05' },
  },
  {
    id: '3',
    name: 'Healthtech Cloud Pitch',
    code: 'CMP-03',
    status: 'draft',
    sent: 450,
    openRate: 18,
    clickRate: 4,
    conversionRate: 1.5,
    createdAt: '2024-01-10',
    segment: { id: '3', name: 'Cold Accounts', accountCount: 100, createdBy: '1', isShared: true, filters: [], createdAt: '2024-01-10' },
  },
  {
    id: '4',
    name: 'Hiring Signal Nurture',
    code: 'CMP-04',
    status: 'completed',
    sent: 320,
    openRate: 35,
    clickRate: 12,
    conversionRate: 4.5,
    createdAt: '2024-01-08',
    segment: { id: '4', name: 'High Intent', accountCount: 80, createdBy: '1', isShared: true, filters: [], createdAt: '2024-01-08' },
  },
]

export default function DashboardPage() {
  const greeting = getGreeting()

  return (
    <DashboardLayout user={currentUser}>
      {/* Breadcrumb */}
      <div className="mb-1 text-xs text-muted-foreground uppercase tracking-wider">
        Sales Rep · Dashboard
      </div>
      
      {/* Header Section */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground flex items-center gap-2">
            {greeting}, Rajat <span className="text-2xl">👋</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {"Here's what's happening across your prospect workspace."}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 h-9">
            New Segment
          </Button>
          <Button size="sm" className="gap-1.5 h-9 bg-[#028090] hover:bg-[#026d7a]">
            <Sparkles className="h-4 w-4" />
            New Campaign
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            subtitle={stat.subtitle}
            iconName={stat.iconName}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="mb-6 grid gap-6 lg:grid-cols-5">
        {/* Sales-Ready Accounts - Takes 3 columns */}
        <div className="lg:col-span-3">
          <AccountList
            accounts={salesReadyAccounts}
            title="Sales-Ready Accounts"
            subtitle="Top scored accounts matching your ICP"
            showViewAll
          />
        </div>

        {/* AI Insights - Takes 2 columns */}
        <div className="lg:col-span-2">
          <InsightCard
            insight={featuredInsight}
            topMovers={topMovers}
            className="h-full"
          />
        </div>
      </div>

      {/* Campaigns Section */}
      <CampaignGrid
        campaigns={recentCampaigns}
        title="Active Campaigns"
        showViewAll
      />
    </DashboardLayout>
  )
}

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}
