import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import ToolPicker from './components/ToolPicker.jsx'
import FridgePicker from './components/FridgePicker.jsx'
import MainScreen from './components/MainScreen.jsx'

// 整个平台的主流程：欢迎 → 选工具 → 选冰箱 → 主界面
export default function App() {
  const [step, setStep] = useState('welcome') // welcome | tool | fridge | main
  const [tool, setTool] = useState(null)
  const [hasFridge, setHasFridge] = useState(null)

  const reset = () => {
    setStep('welcome')
    setTool(null)
    setHasFridge(null)
  }

  return (
    <div className="app">
      {step === 'welcome' && <WelcomeScreen onStart={() => setStep('tool')} />}
      {step === 'tool' && (
        <ToolPicker onPick={(id) => { setTool(id); setStep('fridge') }} onBack={() => setStep('welcome')} />
      )}
      {step === 'fridge' && (
        <FridgePicker onPick={(v) => { setHasFridge(v); setStep('main') }} onBack={() => setStep('tool')} />
      )}
      {step === 'main' && <MainScreen tool={tool} hasFridge={hasFridge} onReset={reset} />}
    </div>
  )
}
