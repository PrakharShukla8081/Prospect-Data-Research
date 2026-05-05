'use client'

import { AccountListItem } from './account-list-item'
import { Card, CardContent, CardHeader, CardTitle, CardAction } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowUpRight } from 'lucide-react'
import type { Account } from '@/types'
import Link from 'next/link'

interface AccountListProps {
  accounts: Account[]
  title?: string
  subtitle?: string
  showViewAll?: boolean
  maxItems?: number
  className?: string
}

export function AccountList({
  accounts,
  title = 'Sales-Ready Accounts',
  subtitle,
  showViewAll = true,
  maxItems = 6,
  className,
}: AccountListProps) {
  const displayAccounts = accounts.slice(0, maxItems)

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div>
          <CardTitle className="text-base font-medium">{title}</CardTitle>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>
        {showViewAll && (
          <CardAction>
            <Button variant="ghost" size="sm" asChild className="gap-1 text-xs h-8">
              <Link href="/dashboard/accounts">
                View all
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardAction>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        {displayAccounts.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-sm text-muted-foreground">No accounts found</p>
          </div>
        ) : (
          <div className="divide-y">
            {displayAccounts.map((account) => (
              <AccountListItem key={account.id} account={account} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
