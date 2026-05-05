'use client'

import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'
import type { AIInsight, TopMover } from '@/types'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface InsightCardProps {
  insight?: AIInsight
  topMovers?: TopMover[]
  className?: string
}

export function InsightCard({ insight, topMovers = [], className }: InsightCardProps) {
  return (
    <Card className={cn('flex flex-col', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">AI Insight of the Day</CardTitle>
          {insight?.aiConfidence && (
            <Badge variant="outline" className="gap-1 text-xs font-normal bg-[#028090]/5 border-[#028090]/20 text-[#028090]">
              <Sparkles className="h-3 w-3" />
              AI {insight.aiConfidence}%
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 pt-0">
        {/* Featured Insight - Dark teal card */}
        {insight && (
          <div className="rounded-xl bg-gradient-to-br from-[#1a3a3a] to-[#0d2626] p-4 text-white">
            <div className="space-y-3">
              <span className="inline-block text-xs font-medium text-[#4ecdc4]">
                {insight.type || 'Trend detected'}
              </span>
              <p className="text-sm font-semibold leading-snug">{insight.title}</p>
              <p className="text-xs text-white/70 leading-relaxed">{insight.message}</p>
              <Button 
                size="sm" 
                variant="outline" 
                className="mt-1 h-8 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white text-xs"
              >
                Review accounts
              </Button>
            </div>
          </div>
        )}

        {/* Top Movers */}
        {topMovers.length > 0 && (
          <div className="flex-1">
            <h4 className="mb-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Top Movers This Week
            </h4>
            <div className="space-y-2.5">
              {topMovers.map((mover) => (
                <Link
                  key={mover.id}
                  href={`/dashboard/accounts/${mover.id}`}
                  className="group flex items-center justify-between py-1"
                >
                  <p className="text-sm text-foreground group-hover:text-[#028090] transition-colors">
                    {mover.companyName}
                  </p>
                  <span className="text-sm font-medium text-[#028090]">
                    +{mover.scoreChange}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
