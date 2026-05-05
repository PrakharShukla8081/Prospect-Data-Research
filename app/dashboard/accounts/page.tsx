'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { AccountsTable } from '@/components/accounts/accounts-table'
import { AccountFilters } from '@/components/accounts/account-filters'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Plus, Download, Upload, ChevronDown, Megaphone, UserPlus, Trash2 } from 'lucide-react'
import type { Account, User } from '@/types'

// Sample data - In production, this would come from your API
const currentUser: User = {
  id: '1',
  email: 'john.carter@company.com',
  name: 'John Carter',
  role: 'sales',
}

const sampleAccounts: Account[] = [
  {
    id: '1',
    companyName: 'Acme Corporation',
    industry: 'Technology',
    employeeCount: 500,
    revenue: '$50M - $100M',
    location: 'San Francisco, CA',
    leadScore: 92,
    icpFitScore: 88,
    intentStrength: 85,
    status: 'sales-ready',
    tags: ['High Intent', 'ICP Match', 'Funding'],
    technographics: ['Salesforce', 'HubSpot', 'AWS'],
    lastActivityDate: '2024-01-15',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-15', confidence: 95 }],
  },
  {
    id: '2',
    companyName: 'TechStart Inc.',
    industry: 'SaaS',
    employeeCount: 150,
    revenue: '$10M - $50M',
    location: 'New York, NY',
    leadScore: 87,
    icpFitScore: 82,
    intentStrength: 90,
    status: 'sales-ready',
    tags: ['Hiring Signal', 'Website Visit'],
    technographics: ['Slack', 'Notion', 'GCP'],
    lastActivityDate: '2024-01-14',
    createdAt: '2024-01-02',
    updatedAt: '2024-01-14',
    sources: [{ name: 'Apollo', lastSync: '2024-01-14', confidence: 88 }],
  },
  {
    id: '3',
    companyName: 'Global Enterprises',
    industry: 'Manufacturing',
    employeeCount: 2000,
    revenue: '$100M - $500M',
    location: 'Chicago, IL',
    leadScore: 84,
    icpFitScore: 90,
    intentStrength: 75,
    status: 'sales-ready',
    tags: ['Enterprise', 'Expansion'],
    technographics: ['SAP', 'Oracle', 'Azure'],
    lastActivityDate: '2024-01-13',
    createdAt: '2024-01-03',
    updatedAt: '2024-01-13',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-13', confidence: 92 }],
  },
  {
    id: '4',
    companyName: 'Innovate Labs',
    industry: 'Biotech',
    employeeCount: 75,
    revenue: '$5M - $10M',
    location: 'Boston, MA',
    leadScore: 78,
    icpFitScore: 72,
    intentStrength: 88,
    status: 'nurturing',
    tags: ['Series B', 'Tech Stack Change'],
    technographics: ['AWS', 'Databricks'],
    lastActivityDate: '2024-01-12',
    createdAt: '2024-01-04',
    updatedAt: '2024-01-12',
    sources: [{ name: 'Apollo', lastSync: '2024-01-12', confidence: 85 }],
  },
  {
    id: '5',
    companyName: 'DataFlow Systems',
    industry: 'Technology',
    employeeCount: 300,
    revenue: '$20M - $50M',
    location: 'Austin, TX',
    leadScore: 65,
    icpFitScore: 68,
    intentStrength: 62,
    status: 'nurturing',
    tags: ['Growth Stage'],
    technographics: ['Snowflake', 'dbt', 'AWS'],
    lastActivityDate: '2024-01-10',
    createdAt: '2024-01-05',
    updatedAt: '2024-01-10',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-10', confidence: 90 }],
  },
  {
    id: '6',
    companyName: 'CloudNine Solutions',
    industry: 'SaaS',
    employeeCount: 80,
    revenue: '$5M - $10M',
    location: 'Seattle, WA',
    leadScore: 55,
    icpFitScore: 60,
    intentStrength: 50,
    status: 'cold',
    tags: ['SMB'],
    technographics: ['AWS', 'React'],
    lastActivityDate: '2024-01-05',
    createdAt: '2024-01-06',
    updatedAt: '2024-01-05',
    sources: [{ name: 'Apollo', lastSync: '2024-01-05', confidence: 82 }],
  },
  {
    id: '7',
    companyName: 'FinTech Pros',
    industry: 'Finance',
    employeeCount: 450,
    revenue: '$30M - $50M',
    location: 'Miami, FL',
    leadScore: 72,
    icpFitScore: 75,
    intentStrength: 70,
    status: 'nurturing',
    tags: ['FinTech', 'Compliance'],
    technographics: ['Stripe', 'Plaid', 'AWS'],
    lastActivityDate: '2024-01-11',
    createdAt: '2024-01-07',
    updatedAt: '2024-01-11',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-11', confidence: 88 }],
  },
  {
    id: '8',
    companyName: 'HealthFirst Medical',
    industry: 'Healthcare',
    employeeCount: 1200,
    revenue: '$80M - $100M',
    location: 'Denver, CO',
    leadScore: 45,
    icpFitScore: 50,
    intentStrength: 40,
    status: 'cold',
    tags: ['Healthcare', 'Enterprise'],
    technographics: ['Epic', 'Azure'],
    lastActivityDate: '2024-01-03',
    createdAt: '2024-01-08',
    updatedAt: '2024-01-03',
    sources: [{ name: 'ZoomInfo', lastSync: '2024-01-03', confidence: 78 }],
  },
]

export default function AccountsPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      setSelectedIds(sampleAccounts.map((a) => a.id))
    } else {
      setSelectedIds([])
    }
  }

  const handleSelectOne = (id: string, selected: boolean) => {
    if (selected) {
      setSelectedIds((prev) => [...prev, id])
    } else {
      setSelectedIds((prev) => prev.filter((i) => i !== id))
    }
  }

  return (
    <DashboardLayout user={currentUser} showViewToggle>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Accounts
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage and research your prospect accounts
          </p>
        </div>
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Download className="h-4 w-4" />
                Export
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Export as CSV</DropdownMenuItem>
              <DropdownMenuItem>Export as Excel</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Upload className="h-4 w-4" />
            Import
          </Button>
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" />
            Add Account
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <AccountFilters />
      </div>

      {/* Bulk Actions Bar */}
      {selectedIds.length > 0 && (
        <div className="mb-4 flex items-center gap-3 rounded-lg border bg-muted/50 px-4 py-3">
          <span className="text-sm font-medium">
            {selectedIds.length} selected
          </span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Megaphone className="h-4 w-4" />
              Add to Campaign
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <UserPlus className="h-4 w-4" />
              Assign
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={() => setSelectedIds([])}
          >
            Clear selection
          </Button>
        </div>
      )}

      {/* Table */}
      <AccountsTable
        accounts={sampleAccounts}
        selectedIds={selectedIds}
        onSelectAll={handleSelectAll}
        onSelectOne={handleSelectOne}
      />

      {/* Pagination Info */}
      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>Showing {sampleAccounts.length} of 2,847 accounts</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
