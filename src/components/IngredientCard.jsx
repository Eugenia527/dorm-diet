import { useRef, useState } from 'react'
import PixelIcon from './PixelIcon.jsx'

// 食材卡片：电脑鼠标悬停 / 手机长按都会弹出储存信息
export default function IngredientCard({ ing, selected, onToggle }) {
  const [showInfo, setShowInfo] = useState(false)
  const pressTimer = useRef(null)
  const longPressed = useRef(false)

  const startPress = () => {
    longPressed.current = false
    pressTimer.current = setTimeout(() => {
      longPressed.current = true
      setShowInfo(true)
    }, 500)
  }
  const cancelPress = () => clearTimeout(pressTimer.current)

  const handleClick = () => {
    if (longPressed.current) { longPressed.current = false; return }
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
      <PixelIcon id={ing.id} size={34} />
      <span className="ing-name">{ing.name}</span>
      {selected && <span className="ing-check">✓</span>}

      {showInfo && (
        <div className="ing-tooltip">
          <div className="tt-line">储存：{ing.storage} · {ing.storageDays}</div>
          <div className="tt-line">热量：{ing.kcal} kcal</div>
          <div className="tt-line">好处：{ing.benefit}</div>
        </div>
      )}
    </div>
  )
}
