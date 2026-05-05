'use client'

import { FeatureBadge } from './feature-badge'
import { Database, Sparkles, MessageSquareText, Layers } from 'lucide-react'

const features = [
  { text: '48k+ accounts', icon: Database },
  { text: 'AI insights', icon: Sparkles },
  { text: 'Prompt campaigns', icon: MessageSquareText },
  { text: '5 connectors', icon: Layers },
]

export function LoginBranding() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#028090] via-[#02919f] to-[#05a3a9] p-10 text-white lg:p-12">
      {/* Background Pattern - Subtle dots */}
      <div className="absolute inset-0 opacity-20">
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="white" opacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* Logo */}
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
            <span className="text-lg font-bold">B</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-semibold tracking-tight">Beno</span>
            <span className="text-xs text-white/70">by OneB Suite</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 space-y-6">
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight lg:text-[42px]">
          Find the next
          <br />
          sales-ready account
          <br />
          in seconds.
        </h1>
        <p className="max-w-md text-pretty text-base text-white/80 leading-relaxed">
          AI-enriched prospect research, intent signals, ICP-based scoring and prompt-driven campaigns — all in one workspace.
        </p>
      </div>

      {/* Feature Badges - 2x2 Grid */}
      <div className="relative z-10">
        <div className="grid grid-cols-2 gap-3 max-w-md">
          {features.map((feature) => (
            <FeatureBadge key={feature.text} text={feature.text} icon={feature.icon} />
          ))}
        </div>
        
        {/* Footer */}
        <p className="mt-8 text-xs text-white/50">
          © 2026 Beno · Confidential
        </p>
      </div>
    </div>
  )
}
