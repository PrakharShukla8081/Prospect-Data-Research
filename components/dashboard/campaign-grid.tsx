'use client'

import { CampaignCard } from './campaign-card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import type { Campaign } from '@/types'
import Link from 'next/link'

interface CampaignGridProps {
  campaigns: Campaign[]
  title?: string
  showViewAll?: boolean
  maxItems?: number
  className?: string
}

export function CampaignGrid({
  campaigns,
  title = 'Active Campaigns',
  showViewAll = true,
  maxItems = 4,
  className,
}: CampaignGridProps) {
  const displayCampaigns = campaigns.slice(0, maxItems)

  return (
    <div className={className}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-medium text-foreground">{title}</h3>
        {showViewAll && (
          <Button variant="ghost" size="sm" asChild className="gap-1 text-xs h-8">
            <Link href="/dashboard/campaigns">
              All campaigns
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        )}
      </div>

      {displayCampaigns.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card p-8 text-center">
          <p className="text-sm text-muted-foreground">No campaigns yet</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {displayCampaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  )
}
