import { useState } from 'react'
import { supabase, isConfigured } from '../lib/supabase.js'

// 注册 / 登录界面（Supabase 邮箱密码），也可走游客模式
export default function AuthScreen({ onAuthed, onGuest }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const configured = isConfigured()

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    setLoading(true)
    const res = mode === 'login'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (res.error) { setErr(res.error.message); return }
    // 注册后如果没自动登录（需要邮箱确认），提示一下
    if (mode === 'register' && !res.data.session) {
      setErr('注册成功！请先去邮箱确认，或点下面「游客模式」先体验')
      return
    }
    onAuthed(res.data.user)
  }

  return (
    <div className="screen auth-screen">
      <h1 className="welcome-title">宿舍减脂餐搭配</h1>
      <div className="auth-card">
        {configured ? (
          <>
            <div className="auth-tabs">
              <button className={`chip ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>登录</button>
              <button className={`chip ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>注册</button>
            </div>
            <form onSubmit={submit}>
              <input className="auth-input" type="email" placeholder="邮箱" value={email}
                onChange={(e) => setEmail(e.target.value)} required />
              <input className="auth-input" type="password" placeholder="密码（至少 6 位）" value={password}
                onChange={(e) => setPassword(e.target.value)} minLength={6} required />
              {err && <p className="auth-err">{err}</p>}
              <button className="btn" disabled={loading}>
                {loading ? '请稍候...' : (mode === 'login' ? '登录' : '注册')}
              </button>
            </form>
            <button className="btn-link" onClick={onGuest}>或用「游客模式」先体验 →</button>
          </>
        ) : (
          <>
            <p className="auth-hint">后端还没配置（在 src/config.js 填 Supabase 密钥即可）。</p>
            <button className="btn" onClick={onGuest}>游客模式进入</button>
          </>
        )}
      </div>
    </div>
  )
}
