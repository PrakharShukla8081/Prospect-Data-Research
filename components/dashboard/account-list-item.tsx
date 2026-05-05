'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { Account } from '@/types'

interface AccountListItemProps {
  account: Account
  className?: string
}

export function AccountListItem({ account, className }: AccountListItemProps) {
  const getScoreRingColor = (score: number) => {
    if (score >= 90) return 'stroke-[#028090]'
    if (score >= 70) return 'stroke-[#028090]'
    if (score >= 50) return 'stroke-amber-500'
    return 'stroke-gray-300'
  }

  const getScoreTextColor = (score: number) => {
    if (score >= 90) return 'text-[#028090]'
    if (score >= 70) return 'text-[#028090]'
    if (score >= 50) return 'text-amber-600'
    return 'text-gray-500'
  }

  // Calculate stroke dasharray for circular progress
  const circumference = 2 * Math.PI * 16 // radius = 16
  const strokeDasharray = `${(account.leadScore / 100) * circumference} ${circumference}`

  return (
    <Link
      href={`/dashboard/accounts/${account.id}`}
      className={cn(
        'group flex items-center gap-4 py-3.5 transition-colors hover:bg-muted/30 -mx-4 px-4',
        className
      )}
    >
      {/* Score Circle */}
      <div className="relative h-11 w-11 flex-shrink-0">
        <svg className="h-11 w-11 -rotate-90" viewBox="0 0 40 40">
          {/* Background circle */}
          <circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-muted"
          />
          {/* Progress circle */}
          <circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            className={getScoreRingColor(account.leadScore)}
          />
        </svg>
        <span className={cn(
          "absolute inset-0 flex items-center justify-center text-sm font-semibold",
          getScoreTextColor(account.leadScore)
        )}>
          {account.leadScore}
        </span>
      </div>

      {/* Company Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium text-foreground group-hover:text-[#028090] transition-colors">
            {account.companyName}
          </h4>
          <span className="text-xs text-muted-foreground">{account.industry}</span>
        </div>
        {/* Tags */}
        <div className="mt-1 flex flex-wrap gap-1.5">
          {account.tags.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="h-5 px-2 text-[10px] font-normal bg-[#028090]/5 border-[#028090]/20 text-[#028090]"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center gap-1.5 text-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span className="text-muted-foreground">Sales-Ready</span>
      </div>
    </Link>
  )
}
