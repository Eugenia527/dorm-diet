import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase.js'
import AuthScreen from './components/AuthScreen.jsx'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import ToolPicker from './components/ToolPicker.jsx'
import FridgePicker from './components/FridgePicker.jsx'
import MainScreen from './components/MainScreen.jsx'

export default function App() {
  const [user, setUser] = useState(null) // null=未登录，'guest'=游客，{id,...}=已登录
  const [checking, setChecking] = useState(true)
  const [step, setStep] = useState('welcome')
  const [tool, setTool] = useState(null)
  const [hasFridge, setHasFridge] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null)
      setChecking(false)
    })
  }, [])

  const reset = () => {
    setStep('welcome')
    setTool(null)
    setHasFridge(null)
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    reset()
  }

  if (checking) return <div className="app"><p className="empty-tip">加载中...</p></div>
  if (!user) return <AuthScreen onAuthed={setUser} onGuest={() => setUser('guest')} />

  return (
    <div className="app">
      {step === 'welcome' && <WelcomeScreen onStart={() => setStep('tool')} />}
      {step === 'tool' && (
        <ToolPicker onPick={(id) => { setTool(id); setStep('fridge') }} onBack={() => setStep('welcome')} />
      )}
      {step === 'fridge' && (
        <FridgePicker onPick={(v) => { setHasFridge(v); setStep('main') }} onBack={() => setStep('tool')} />
      )}
      {step === 'main' && (
        <MainScreen tool={tool} hasFridge={hasFridge} onReset={reset} user={user} onLogout={logout} />
      )}
    </div>
  )
}
