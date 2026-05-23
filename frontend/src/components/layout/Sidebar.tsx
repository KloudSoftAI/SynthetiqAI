import {
  Users,
  BarChart3,
  History,
  GitBranch,
  Terminal,
  LogOut,
} from 'lucide-react'

export type SynthetiqView = 'generator' | 'charts' | 'history' | 'pathways' | 'api'

interface SidebarProps {
  active: SynthetiqView
  onNavigate: (view: SynthetiqView) => void
  onLogout: () => void
}

const NAV: { id: SynthetiqView; label: string; icon: typeof Users }[] = [
  { id: 'generator', label: 'Generator', icon: Users },
  { id: 'charts', label: 'Charts', icon: BarChart3 },
  { id: 'history', label: 'History', icon: History },
  { id: 'pathways', label: 'Pathways', icon: GitBranch },
  { id: 'api', label: 'API Docs', icon: Terminal },
]

export default function Sidebar({ active, onNavigate, onLogout }: SidebarProps) {
  return (
    <aside
      className="fixed left-0 top-0 h-screen w-[220px] flex flex-col"
      style={{ backgroundColor: 'var(--sidebar-bg)' }}
    >
      <div className="px-5 py-6 border-b border-white/10">
        <h1 className="text-white font-bold text-lg leading-tight">SynthetiqAI Free</h1>
        <p className="text-white/60 text-xs mt-1">Synthetic NHS Data</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              active === id
                ? 'text-white'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
            style={active === id ? { backgroundColor: 'var(--teal-primary)' } : undefined}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut size={18} />
          Log out
        </button>
      </div>
    </aside>
  )
}
