'use client'

import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface FeatureBadgeProps {
  text: string
  icon: LucideIcon
  className?: string
}

export function FeatureBadge({ text, icon: Icon, className }: FeatureBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2.5 rounded-lg bg-white/15 px-4 py-2.5 text-sm text-white backdrop-blur-sm',
        className
      )}
    >
      <Icon className="h-4 w-4 text-white/90" />
      <span className="font-medium">{text}</span>
    </div>
  )
}
