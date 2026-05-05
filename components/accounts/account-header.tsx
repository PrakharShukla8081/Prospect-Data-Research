'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { LeadScoreBadge } from './lead-score-badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  ArrowLeft,
  ExternalLink,
  MoreHorizontal,
  Megaphone,
  UserPlus,
  Star,
  Share2,
  Edit,
  Trash2,
  Building2,
  MapPin,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Account } from '@/types'

interface AccountHeaderProps {
  account: Account
  className?: string
}

export function AccountHeader({ account, className }: AccountHeaderProps) {
  const getStatusColor = (status: Account['status']) => {
    switch (status) {
      case 'sales-ready':
        return 'bg-success/10 text-success border-success/20'
      case 'nurturing':
        return 'bg-warning/10 text-warning border-warning/20'
      case 'cold':
        return 'bg-muted text-muted-foreground border-muted'
      case 'blocked':
        return 'bg-destructive/10 text-destructive border-destructive/20'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  const formatStatus = (status: Account['status']) => {
    return status
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Back Button */}
      <Link
        href="/dashboard/accounts"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Accounts
      </Link>

      {/* Header Content */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          {/* Company Avatar */}
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Building2 className="h-7 w-7" />
          </div>

          {/* Company Info */}
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight">
                {account.companyName}
              </h1>
              <Badge
                variant="outline"
                className={cn('text-xs', getStatusColor(account.status))}
              >
                {formatStatus(account.status)}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5" />
                {account.industry}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {account.location}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                {account.employeeCount.toLocaleString()} employees
              </span>
              {account.website && (
                <a
                  href={`https://${account.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-primary hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {account.website}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Actions & Score */}
        <div className="flex items-center gap-4">
          <LeadScoreBadge
            score={account.leadScore}
            icpFit={account.icpFitScore}
            intentStrength={account.intentStrength}
            size="lg"
          />

          <div className="flex gap-2">
            <Button size="sm" className="gap-1.5">
              <Megaphone className="h-4 w-4" />
              Add to Campaign
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <UserPlus className="h-4 w-4" />
              Assign
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon-sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="gap-2">
                  <Star className="h-4 w-4" />
                  Add to Favorites
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2">
                  <Share2 className="h-4 w-4" />
                  Share
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2">
                  <Edit className="h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
                  <Trash2 className="h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {account.tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  )
}
