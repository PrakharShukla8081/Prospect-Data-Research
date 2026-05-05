'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import type { User, NavGroup } from '@/types'
import {
  LayoutDashboard,
  Building2,
  Filter,
  Lightbulb,
  Megaphone,
  Users,
  Settings,
  Database,
  FileText,
  Shield,
  ChevronDown,
  LogOut,
  LayoutPanelLeft,
  Copy,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface SidebarProps {
  user?: User
  collapsed?: boolean
  onCollapse?: (collapsed: boolean) => void
}

const navigationGroups: NavGroup[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
      { id: 'accounts', label: 'Accounts', href: '/dashboard/accounts', icon: 'accounts' },
      { id: 'segments', label: 'Segments & ICP', href: '/dashboard/segments', icon: 'segments' },
      { id: 'insights', label: 'Insights', href: '/dashboard/insights', icon: 'insights' },
      { id: 'campaigns', label: 'Campaigns', href: '/dashboard/campaigns', icon: 'campaigns' },
      { id: 'collaboration', label: 'Collaboration', href: '/dashboard/collaboration', icon: 'collaboration' },
      { id: 'screens', label: 'All Screens', href: '/dashboard/screens', icon: 'screens' },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    items: [
      { id: 'sources', label: 'Data Sources', href: '/dashboard/sources', icon: 'sources' },
      { id: 'duplicates', label: 'Duplicates', href: '/dashboard/duplicates', icon: 'duplicates' },
      { id: 'audit', label: 'Audit Log', href: '/dashboard/audit', icon: 'audit' },
      { id: 'users', label: 'Users & Roles', href: '/dashboard/users', icon: 'users' },
    ],
  },
]

const iconMap: Record<string, React.ElementType> = {
  dashboard: LayoutDashboard,
  accounts: Building2,
  segments: Filter,
  insights: Lightbulb,
  campaigns: Megaphone,
  collaboration: Users,
  screens: LayoutPanelLeft,
  sources: Database,
  duplicates: Copy,
  audit: FileText,
  users: Shield,
}

const defaultUser: User = {
  id: '1',
  email: 'rajat@beno.io',
  name: 'Rajat Sharma',
  role: 'sales',
  avatar: undefined,
}

export function Sidebar({ user = defaultUser, collapsed = false }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getRoleLabel = (role: string) => {
    const roleLabels: Record<string, string> = {
      admin: 'Admin',
      sales: 'Sales Rep',
      marketing: 'Marketing',
      analyst: 'Analyst',
      viewer: 'Viewer',
    }
    return roleLabels[role] || role
  }

  const handleSignOut = () => {
    router.push('/login')
  }

  return (
    <aside
      className={cn(
        'flex h-screen flex-col bg-[#1a3a3a] text-white',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex h-14 items-center gap-3 border-b border-white/10 px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#028090]">
          <span className="text-sm font-bold text-white">B</span>
        </div>
        {!collapsed && (
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-tight">Beno</span>
            <span className="text-[10px] text-white/50">Prospect Tool</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navigationGroups.map((group) => (
          <div key={group.id} className="mb-5">
            {!collapsed && (
              <h3 className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-white/40">
                {group.label}
              </h3>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = iconMap[item.icon] || LayoutDashboard
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-md px-3 py-2 text-[13px] font-medium transition-colors',
                        isActive
                          ? 'bg-[#028090] text-white'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#028090] px-1 text-[10px] font-medium text-white">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Section */}
      <div className="border-t border-white/10 p-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={cn(
                'flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-white/10',
                collapsed && 'justify-center px-0'
              )}
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-[#028090] text-xs text-white">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
              {!collapsed && (
                <>
                  <div className="flex-1 text-left">
                    <p className="text-[13px] font-medium leading-none text-white">{user.name}</p>
                    <p className="mt-0.5 text-[11px] text-white/50">
                      {getRoleLabel(user.role)}
                    </p>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-white/50" />
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="text-destructive focus:text-destructive"
              onClick={handleSignOut}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  )
}
