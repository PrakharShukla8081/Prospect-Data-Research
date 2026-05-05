'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import type { Campaign } from '@/types'

interface CampaignCardProps {
  campaign: Campaign
  className?: string
}

export function CampaignCard({ campaign, className }: CampaignCardProps) {
  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-500'
      case 'completed':
        return 'bg-[#028090]'
      case 'scheduled':
        return 'bg-amber-500'
      case 'paused':
        return 'bg-gray-400'
      case 'draft':
        return 'bg-gray-400'
      default:
        return 'bg-gray-400'
    }
  }

  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  return (
    <Link href={`/dashboard/campaigns/${campaign.id}`}>
      <Card
        className={cn(
          'group transition-all hover:border-primary/20 hover:shadow-sm',
          className
        )}
      >
        <CardContent className="p-4">
          {/* Header */}
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-mono">
              {campaign.code || `CMP-${campaign.id.padStart(2, '0')}`}
            </span>
            <div className="flex items-center gap-1.5">
              <span className={cn('h-1.5 w-1.5 rounded-full', getStatusColor(campaign.status))} />
              <span className="text-xs text-muted-foreground">
                {formatStatus(campaign.status)}
              </span>
            </div>
          </div>

          {/* Campaign Name */}
          <h4 className="text-sm font-medium text-foreground group-hover:text-[#028090] transition-colors mb-4">
            {campaign.name}
          </h4>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2 pt-3 border-t">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-0.5">Sent</p>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[#028090]/60 rounded-full" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-0.5">Open</p>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[#028090]/60 rounded-full" style={{ width: `${campaign.openRate}%` }} />
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-0.5">Conv</p>
              <div className="h-1 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-[#028090]/60 rounded-full" style={{ width: `${campaign.conversionRate * 10}%` }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
