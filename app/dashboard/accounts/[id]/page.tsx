import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { AccountHeader } from '@/components/accounts/account-header'
import { AccountDetails } from '@/components/accounts/account-details'
import type { Metadata } from 'next'
import type { Account, User } from '@/types'

// Sample data - In production, this would come from your API
const currentUser: User = {
  id: '1',
  email: 'john.carter@company.com',
  name: 'John Carter',
  role: 'sales',
}

// This would be fetched from your API based on the ID
const getAccount = (id: string): Account => {
  const accounts: Record<string, Account> = {
    '1': {
      id: '1',
      companyName: 'Acme Corporation',
      industry: 'Technology',
      employeeCount: 500,
      revenue: '$50M - $100M',
      website: 'acmecorp.com',
      location: 'San Francisco, CA',
      leadScore: 92,
      icpFitScore: 88,
      intentStrength: 85,
      status: 'sales-ready',
      tags: ['High Intent', 'ICP Match', 'Funding', 'Enterprise'],
      technographics: ['Salesforce', 'HubSpot', 'AWS', 'Slack', 'Notion'],
      lastActivityDate: '2024-01-15',
      rightPOC: {
        id: 'c1',
        name: 'Sarah Johnson',
        title: 'VP of Sales',
        email: 'sarah@acmecorp.com',
        linkedIn: 'linkedin.com/in/sarahjohnson',
      },
      createdAt: '2024-01-01',
      updatedAt: '2024-01-15',
      sources: [
        { name: 'ZoomInfo', lastSync: '2024-01-15', confidence: 95 },
        { name: 'Apollo', lastSync: '2024-01-14', confidence: 88 },
        { name: 'Manual Entry', lastSync: '2024-01-10', confidence: 100 },
      ],
    },
    '2': {
      id: '2',
      companyName: 'TechStart Inc.',
      industry: 'SaaS',
      employeeCount: 150,
      revenue: '$10M - $50M',
      website: 'techstart.io',
      location: 'New York, NY',
      leadScore: 87,
      icpFitScore: 82,
      intentStrength: 90,
      status: 'sales-ready',
      tags: ['Hiring Signal', 'Website Visit', 'Growth Stage'],
      technographics: ['Slack', 'Notion', 'GCP', 'Stripe', 'Intercom'],
      lastActivityDate: '2024-01-14',
      rightPOC: {
        id: 'c2',
        name: 'Michael Chen',
        title: 'CTO',
        email: 'michael@techstart.io',
        linkedIn: 'linkedin.com/in/michaelchen',
      },
      createdAt: '2024-01-02',
      updatedAt: '2024-01-14',
      sources: [
        { name: 'Apollo', lastSync: '2024-01-14', confidence: 88 },
        { name: 'LinkedIn Sales Nav', lastSync: '2024-01-12', confidence: 92 },
      ],
    },
  }

  return accounts[id] || accounts['1']
}

export async function generateMetadata(
  props: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const params = await props.params
  const account = getAccount(params.id)
  return {
    title: `${account.companyName} - Beno`,
    description: `View details for ${account.companyName}`,
  }
}

export default async function AccountDetailPage(
  props: {
    params: Promise<{ id: string }>
  }
) {
  const params = await props.params
  const account = getAccount(params.id)

  return (
    <DashboardLayout user={currentUser}>
      <div className="mx-auto max-w-6xl space-y-8">
        <AccountHeader account={account} />
        <AccountDetails account={account} />
      </div>
    </DashboardLayout>
  )
}
