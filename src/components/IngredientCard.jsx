import { useRef, useState } from 'react'
import PixelIcon from './PixelIcon.jsx'

// 食材卡片：电脑鼠标悬停 / 手机长按都会弹出储存信息
export default function IngredientCard({ ing, selected, onToggle }) {
  const [showInfo, setShowInfo] = useState(false)
  const pressTimer = useRef(null)
  const longPressed = useRef(false)

  // 长按（500ms）触发，用于手机端
  const startPress = () => {
    longPressed.current = false
    pressTimer.current = setTimeout(() => {
      longPressed.current = true
      setShowInfo(true)
    }, 500)
  }
  const cancelPress = () => clearTimeout(pressTimer.current)

  const handleClick = () => {
    // 长按后松手，不触发选中
    if (longPressed.current) {
      longPressed.current = false
      return
    }
    setShowInfo(false)
    onToggle(ing.id)
  }

  return (
    <div
      className={`ing-card ${selected ? 'selected' : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setShowInfo(true)}
      onMouseLeave={() => { setShowInfo(false); cancelPress() }}
      onPointerDown={startPress}
      onPointerUp={cancelPress}
      onPointerLeave={cancelPress}
    >
      <PixelIcon emoji={ing.emoji} size={34} />
      <span className="ing-name">{ing.name}</span>
      {selected && <span className="ing-check">✓</span>}

      {showInfo && (
        <div className="ing-tooltip">
          <div className="tt-line">📦 {ing.storage} · 能放 {ing.storageDays}</div>
          <div className="tt-line">🔥 {ing.kcal} kcal</div>
          <div className="tt-line">💚 {ing.benefit}</div>
        </div>
      )}
    </div>
  )
}
