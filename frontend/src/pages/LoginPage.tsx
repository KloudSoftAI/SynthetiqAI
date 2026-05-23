import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

interface Props {
  onSuccess: () => void
}

export default function LoginPage({ onSuccess }: Props) {
  const { login } = useAuth()
  const [username, setUsername] = useState('demo')
  const [password, setPassword] = useState('demo')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(username, password)
      onSuccess()
    } catch {
      setError('Invalid credentials. Try demo / demo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--teal-fill)' }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-md p-8 w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold" style={{ color: 'var(--teal-hover)' }}>
          SynthetiqAI Free
        </h1>
        <p className="text-sm text-slate-600">
          Synthetic NHS patient generator. Sign in with{' '}
          <code className="font-mono-nhs text-xs">demo / demo</code>.
        </p>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <input
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--teal-primary)]"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
        />
        <input
          type="password"
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--teal-primary)]"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full text-white rounded-lg py-2 font-medium disabled:opacity-50"
          style={{ backgroundColor: 'var(--teal-primary)' }}
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}
