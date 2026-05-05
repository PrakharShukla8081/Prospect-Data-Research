'use client'

import { cn } from '@/lib/utils'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { Progress } from '@/components/ui/progress'

interface LeadScoreBadgeProps {
  score: number
  icpFit?: number
  intentStrength?: number
  showBreakdown?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function LeadScoreBadge({
  score,
  icpFit,
  intentStrength,
  showBreakdown = true,
  size = 'md',
  className,
}: LeadScoreBadgeProps) {
  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-success bg-success/10 ring-success/30'
    if (s >= 60) return 'text-warning bg-warning/10 ring-warning/30'
    if (s >= 40) return 'text-muted-foreground bg-muted ring-muted'
    return 'text-destructive bg-destructive/10 ring-destructive/30'
  }

  const getProgressColor = (s: number) => {
    if (s >= 80) return 'bg-success'
    if (s >= 60) return 'bg-warning'
    if (s >= 40) return 'bg-muted-foreground'
    return 'bg-destructive'
  }

  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
  }

  const badgeElement = (
    <div
      className={cn(
        'flex items-center justify-center rounded-full font-semibold ring-2',
        sizeClasses[size],
        getScoreColor(score),
        className
      )}
    >
      {score}
    </div>
  )

  if (!showBreakdown || (icpFit === undefined && intentStrength === undefined)) {
    return badgeElement
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button className="cursor-help">{badgeElement}</button>
        </TooltipTrigger>
        <TooltipContent side="left" className="w-64 p-4">
          <div className="space-y-3">
            <div className="text-center">
              <p className="text-2xl font-bold">{score}</p>
              <p className="text-xs text-muted-foreground">Lead Score</p>
            </div>
            <div className="space-y-2">
              {icpFit !== undefined && (
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">ICP Fit</span>
                    <span className="font-medium">{icpFit}%</span>
                  </div>
                  <Progress
                    value={icpFit}
                    className="h-1.5"
                    style={
                      {
                        '--progress-background': getProgressColor(icpFit),
                      } as React.CSSProperties
                    }
                  />
                </div>
              )}
              {intentStrength !== undefined && (
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Intent Strength</span>
                    <span className="font-medium">{intentStrength}%</span>
                  </div>
                  <Progress
                    value={intentStrength}
                    className="h-1.5"
                    style={
                      {
                        '--progress-background': getProgressColor(intentStrength),
                      } as React.CSSProperties
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
