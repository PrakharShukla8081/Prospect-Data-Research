'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Search,
  Bell,
  ChevronDown,
  PanelLeftClose,
  HelpCircle,
} from 'lucide-react'

interface HeaderProps {
  onSidebarToggle?: () => void
  showSidebarToggle?: boolean
}

const viewAsOptions = [
  { value: 'sales', label: 'Sales Rep' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'admin', label: 'Admin' },
  { value: 'analyst', label: 'Analyst' },
]

export function Header({ onSidebarToggle, showSidebarToggle = true }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentView, setCurrentView] = useState('sales')
  const [notifications] = useState([
    { id: '1', message: 'New high-intent account detected', time: '2m ago' },
    { id: '2', message: 'Campaign "Q2 Outreach" completed', time: '1h ago' },
    { id: '3', message: '5 accounts moved to sales-ready', time: '3h ago' },
  ])

  const currentViewLabel = viewAsOptions.find((v) => v.value === currentView)?.label || 'Sales Rep'

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-white px-4">
      <div className="flex flex-1 items-center gap-3">
        {/* Sidebar Toggle */}
        {showSidebarToggle && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={onSidebarToggle}
          >
            <PanelLeftClose className="h-4 w-4" />
          </Button>
        )}

        {/* Search */}
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search accounts, segments, campaigns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 pl-9 bg-muted/50 border-0"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* View As Dropdown */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="hidden sm:inline">View as</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1.5 font-medium">
                {currentViewLabel}
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {viewAsOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => setCurrentView(option.value)}
                >
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-8 w-8">
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#028090] text-[10px] font-medium text-white">
                  {notifications.length}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="px-3 py-2 border-b">
              <h4 className="font-semibold text-sm">Notifications</h4>
            </div>
            {notifications.map((notification) => (
              <DropdownMenuItem key={notification.id} className="flex flex-col items-start gap-1 py-3">
                <span className="text-sm">{notification.message}</span>
                <span className="text-xs text-muted-foreground">{notification.time}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Help */}
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <HelpCircle className="h-4 w-4" />
        </Button>
      </div>
    </header>
  )
}
