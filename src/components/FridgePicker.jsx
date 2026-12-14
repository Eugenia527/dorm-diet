import PixelArt from './PixelArt.jsx'
import { ART } from '../data/pixelart.js'

export default function FridgePicker({ onPick, onBack }) {
  return (
    <div className="screen">
      <h2 className="step-title">② 宿舍有没有冰箱？</h2>
      <p className="step-hint">有没有冰箱，决定能存哪些食材（冷藏/冷冻的需要冰箱）</p>
      <div className="card-grid">
        <button className="option-card" onClick={() => onPick(true)}>
          <PixelArt map={ART.fridge} size={44} />
          <span className="option-name">有冰箱</span>
          <span className="option-desc">能存冷藏、冷冻食材，选择更多</span>
        </button>
        <button className="option-card" onClick={() => onPick(false)}>
          <PixelArt map={ART.nofridge} size={44} />
          <span className="option-name">无冰箱</span>
          <span className="option-desc">只选常温、阴凉耐放的食材</span>
        </button>
      </div>
      <button className="btn btn-back" onClick={onBack}>← 返回</button>
    </div>
  )
}
