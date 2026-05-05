// User and Authentication Types
export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  workspace?: Workspace
}

export type UserRole = 'admin' | 'sales' | 'marketing' | 'analyst' | 'viewer'

export interface Workspace {
  id: string
  name: string
  logo?: string
}

// Account and Lead Types
export interface Account {
  id: string
  companyName: string
  industry: string
  employeeCount: number
  revenue?: string
  website?: string
  location?: string
  leadScore: number
  icpFitScore: number
  intentStrength: number
  status: AccountStatus
  tags: string[]
  technographics: string[]
  lastActivityDate: string
  rightPOC?: Contact
  createdAt: string
  updatedAt: string
  sources: DataSource[]
}

export type AccountStatus = 'sales-ready' | 'nurturing' | 'cold' | 'blocked'

export interface Contact {
  id: string
  name: string
  title: string
  email?: string
  phone?: string
  linkedIn?: string
}

export interface DataSource {
  name: string
  lastSync: string
  confidence: number
}

// Dashboard Types
export interface StatCard {
  id: string
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: string
}

export interface AIInsight {
  id: string
  title: string
  message: string
  priority: 'high' | 'medium' | 'low'
  type?: string
  aiConfidence?: number
  accountId?: string
  createdAt: string
}

export interface TopMover {
  id: string
  companyName: string
  scoreChange: number
  reason: string
}

// Campaign Types
export interface Campaign {
  id: string
  name: string
  code?: string
  status: CampaignStatus
  sent: number
  openRate: number
  clickRate: number
  conversionRate: number
  createdAt: string
  segment?: Segment
}

export type CampaignStatus = 'draft' | 'scheduled' | 'active' | 'paused' | 'completed'

// Segment Types
export interface Segment {
  id: string
  name: string
  description?: string
  accountCount: number
  createdBy: string
  isShared: boolean
  filters: SegmentFilter[]
  createdAt: string
}

export interface SegmentFilter {
  field: string
  operator: FilterOperator
  value: string | number | string[]
  logic?: 'AND' | 'OR'
}

export type FilterOperator = 'equals' | 'notEquals' | 'contains' | 'greaterThan' | 'lessThan' | 'in' | 'between'

// Navigation Types
export interface NavItem {
  id: string
  label: string
  href: string
  icon: string
  badge?: number
  isActive?: boolean
  children?: NavItem[]
}

export interface NavGroup {
  id: string
  label: string
  items: NavItem[]
}

// Pagination Types
export interface PaginationParams {
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: PaginationParams
}

// Filter and Sort Types
export interface SortConfig {
  field: string
  direction: 'asc' | 'desc'
}

export interface FilterConfig {
  [key: string]: string | number | string[] | undefined
}
