import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { GenerationProvider } from './context/GenerationContext'
import Sidebar, { type SynthetiqView } from './components/layout/Sidebar'
import LoginPage from './pages/LoginPage'
import LandingPage from './pages/LandingPage'
import GeneratorPage from './pages/GeneratorPage'
import ChartsPage from './pages/ChartsPage'
import HistoryPage from './pages/HistoryPage'
import PathwaysPage from './pages/PathwaysPage'
import ApiDocsPage from './pages/ApiDocsPage'

type View = 'landing' | 'login' | SynthetiqView

function AppShell() {
  const { isAuthenticated, logout } = useAuth()
  const [view, setView] = useState<View>(isAuthenticated ? 'generator' : 'landing')

  if (view === 'login' || (!isAuthenticated && view !== 'landing')) {
    return <LoginPage onSuccess={() => setView('generator')} />
  }

  if (!isAuthenticated) {
    return <LandingPage onLogin={() => setView('login')} />
  }

  const navView = view as SynthetiqView

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        active={navView}
        onNavigate={(v) => setView(v)}
        onLogout={() => {
          logout()
          setView('landing')
        }}
      />
      <main className="ml-[220px] min-h-screen p-8">
        {navView === 'generator' && <GeneratorPage />}
        {navView === 'charts' && <ChartsPage />}
        {navView === 'history' && <HistoryPage />}
        {navView === 'pathways' && <PathwaysPage />}
        {navView === 'api' && <ApiDocsPage />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <GenerationProvider>
        <AppShell />
      </GenerationProvider>
    </AuthProvider>
  )
}
