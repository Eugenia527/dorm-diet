import { useEffect, useState } from 'react'
import PixelIcon from './PixelIcon.jsx'

// 烹饪动画弹窗：进度条 → 展示成品像素图 → 用户收下后计入热量
export default function CookingModal({ recipe, onClose }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(timer); setDone(true); return 100 }
        return p + 2
      })
    }, 40)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="modal-overlay">
      <div className="modal cooking-modal">
        {!done ? (
          <>
            <div className="cook-title">烹饪中...</div>
            <div className="modal-dish"><PixelIcon id={recipe.sprite} size={72} /></div>
            <div className="cook-name">{recipe.name}</div>
            <div className="progress-wrap">
              <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <div className="progress-text">{progress}%</div>
          </>
        ) : (
          <>
            <div className="cook-title">做好啦！</div>
            <div className="result-dish"><PixelIcon id={recipe.sprite} size={96} /></div>
            <div className="cook-name">{recipe.name}</div>
            <div className="result-kcal">+{recipe.kcal} kcal 已计入今日</div>
            <button className="btn" onClick={onClose}>收下！</button>
          </>
        )}
      </div>
    </div>
  )
}
