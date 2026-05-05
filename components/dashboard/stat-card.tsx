'use client'

import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import {
  TrendingUp,
  Building2,
  Sparkles,
  DollarSign,
  Users,
  Target,
  Zap,
  BarChart3,
} from 'lucide-react'

const iconMap = {
  'trending-up': TrendingUp,
  'building': Building2,
  'sparkles': Sparkles,
  'dollar': DollarSign,
  'users': Users,
  'target': Target,
  'zap': Zap,
  'chart': BarChart3,
} as const

type IconName = keyof typeof iconMap

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  iconName?: IconName
  className?: string
}

export function StatCard({
  title,
  value,
  subtitle,
  iconName,
  className,
}: StatCardProps) {
  const Icon = iconName ? iconMap[iconName] : null

  return (
    <Card className={cn('relative overflow-hidden', className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-semibold tracking-tight">{value}</p>
            {subtitle && (
              <p className="text-xs text-muted-foreground">{subtitle}</p>
            )}
          </div>
          {Icon && (
            <div className="rounded-lg bg-[#028090]/10 p-2">
              <Icon className="h-5 w-5 text-[#028090]" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
