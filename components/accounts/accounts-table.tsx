'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { LeadScoreBadge } from './lead-score-badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal, ExternalLink, UserPlus, Megaphone, Trash2 } from 'lucide-react'
import type { Account, PaginationParams } from '@/types'

interface AccountsTableProps {
  accounts: Account[]
  pagination?: PaginationParams
  selectedIds?: string[]
  onSelectAll?: (selected: boolean) => void
  onSelectOne?: (id: string, selected: boolean) => void
  onPageChange?: (page: number) => void
  isLoading?: boolean
  className?: string
}

export function AccountsTable({
  accounts,
  selectedIds = [],
  onSelectAll,
  onSelectOne,
  className,
}: AccountsTableProps) {
  const allSelected = accounts.length > 0 && selectedIds.length === accounts.length
  const someSelected = selectedIds.length > 0 && selectedIds.length < accounts.length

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className={cn('rounded-lg border bg-card', className)}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                checked={allSelected}
                // @ts-expect-error - indeterminate is a valid prop
                indeterminate={someSelected}
                onCheckedChange={(checked) => onSelectAll?.(!!checked)}
                aria-label="Select all accounts"
              />
            </TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Industry</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead className="text-center">Score</TableHead>
            <TableHead>Last Activity</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {accounts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                <p className="text-sm text-muted-foreground">No accounts found</p>
              </TableCell>
            </TableRow>
          ) : (
            accounts.map((account) => (
              <TableRow key={account.id} className="group">
                <TableCell>
                  <Checkbox
                    checked={selectedIds.includes(account.id)}
                    onCheckedChange={(checked) =>
                      onSelectOne?.(account.id, !!checked)
                    }
                    aria-label={`Select ${account.companyName}`}
                  />
                </TableCell>
                <TableCell>
                  <Link
                    href={`/dashboard/accounts/${account.id}`}
                    className="flex flex-col hover:underline"
                  >
                    <span className="font-medium text-foreground group-hover:text-primary">
                      {account.companyName}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {account.location}
                    </span>
                  </Link>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {account.industry}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn('text-xs', getStatusColor(account.status))}
                  >
                    {formatStatus(account.status)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {account.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                    {account.tags.length > 2 && (
                      <span className="inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                        +{account.tags.length - 2}
                      </span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <div className="flex justify-center">
                    <LeadScoreBadge
                      score={account.leadScore}
                      icpFit={account.icpFitScore}
                      intentStrength={account.intentStrength}
                      size="sm"
                    />
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatDate(account.lastActivityDate)}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="opacity-0 group-hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link
                          href={`/dashboard/accounts/${account.id}`}
                          className="flex items-center gap-2"
                        >
                          <ExternalLink className="h-4 w-4" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2">
                        <UserPlus className="h-4 w-4" />
                        Assign Rep
                      </DropdownMenuItem>
                      <DropdownMenuItem className="flex items-center gap-2">
                        <Megaphone className="h-4 w-4" />
                        Add to Campaign
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="flex items-center gap-2 text-destructive focus:text-destructive">
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
