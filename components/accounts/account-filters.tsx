'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Slider } from '@/components/ui/slider'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FilterState {
  search: string
  status: string
  industry: string
  scoreRange: [number, number]
}

interface AccountFiltersProps {
  onFilterChange?: (filters: FilterState) => void
  className?: string
}

const industries = [
  'All Industries',
  'Technology',
  'SaaS',
  'Manufacturing',
  'Healthcare',
  'Finance',
  'Retail',
  'Biotech',
]

const statuses = [
  { value: 'all', label: 'All Statuses' },
  { value: 'sales-ready', label: 'Sales Ready' },
  { value: 'nurturing', label: 'Nurturing' },
  { value: 'cold', label: 'Cold' },
  { value: 'blocked', label: 'Blocked' },
]

export function AccountFilters({ onFilterChange, className }: AccountFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    status: 'all',
    industry: 'All Industries',
    scoreRange: [0, 100],
  })

  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const activeFilterCount = [
    filters.status !== 'all',
    filters.industry !== 'All Industries',
    filters.scoreRange[0] > 0 || filters.scoreRange[1] < 100,
  ].filter(Boolean).length

  const clearFilters = () => {
    const defaultFilters: FilterState = {
      search: '',
      status: 'all',
      industry: 'All Industries',
      scoreRange: [0, 100],
    }
    setFilters(defaultFilters)
    onFilterChange?.(defaultFilters)
  }

  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {/* Search */}
      <div className="relative flex-1 min-w-64">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search accounts..."
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Status Filter */}
      <Select
        value={filters.status}
        onValueChange={(value) => updateFilter('status', value)}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          {statuses.map((status) => (
            <SelectItem key={status.value} value={status.value}>
              {status.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Industry Filter */}
      <Select
        value={filters.industry}
        onValueChange={(value) => updateFilter('industry', value)}
      >
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Industry" />
        </SelectTrigger>
        <SelectContent>
          {industries.map((industry) => (
            <SelectItem key={industry} value={industry}>
              {industry}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Advanced Filters */}
      <Popover open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            More Filters
            {activeFilterCount > 0 && (
              <Badge className="ml-1 h-5 w-5 rounded-full p-0 text-xs">
                {activeFilterCount}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Filters</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
              >
                Clear all
              </Button>
            </div>

            {/* Score Range */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Lead Score</label>
                <span className="text-sm text-muted-foreground">
                  {filters.scoreRange[0]} - {filters.scoreRange[1]}
                </span>
              </div>
              <Slider
                value={filters.scoreRange}
                onValueChange={(value) =>
                  updateFilter('scoreRange', value as [number, number])
                }
                min={0}
                max={100}
                step={5}
                className="py-2"
              />
            </div>
          </div>
        </PopoverContent>
      </Popover>

      {/* Clear Filters Button */}
      {(filters.search || activeFilterCount > 0) && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="gap-1 text-muted-foreground"
        >
          <X className="h-4 w-4" />
          Clear
        </Button>
      )}
    </div>
  )
}
