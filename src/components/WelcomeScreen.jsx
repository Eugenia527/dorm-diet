import { useEffect, useState } from 'react'
import PixelArt from './PixelArt.jsx'
import { ART } from '../data/pixelart.js'

// 打字机效果：逐字显示文本
function useTypewriter(text, speed = 90, delay = 0) {
  const [out, setOut] = useState('')
  useEffect(() => {
    setOut('')
    let i = 0
    let timer = null
    const start = () => {
      timer = setInterval(() => {
        i++
        setOut(text.slice(0, i))
        if (i >= text.length) clearInterval(timer)
      }, speed)
    }
    const wait = setTimeout(start, delay)
    return () => { clearTimeout(wait); clearInterval(timer) }
  }, [text, speed, delay])
  return out
}

export default function WelcomeScreen({ onStart }) {
  const title = useTypewriter('宿舍减脂餐搭配', 90, 0)
  const sub = useTypewriter('今天吃点什么健康的？', 75, 700)

  return (
    <div className="screen welcome">
      <div className="welcome-logo"><PixelArt map={ART.pot} size={64} /></div>
      <h1 className="welcome-title typewriter">{title}</h1>
      <p className="welcome-sub typewriter">{sub}</p>
      <button className="btn" onClick={onStart}>开始搭配</button>
      <p className="welcome-foot">参考国家卫健委《成人肥胖食养指南（2024年版）》</p>
    </div>
  )
}
