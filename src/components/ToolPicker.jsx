import { tools } from '../data/tools.js'
import PixelIcon from './PixelIcon.jsx'

export default function ToolPicker({ onPick, onBack }) {
  return (
    <div className="screen">
      <h2 className="step-title">① 宿舍有什么工具？</h2>
      <div className="card-grid">
        {tools.map((t) => (
          <button key={t.id} className="option-card" onClick={() => onPick(t.id)}>
            <PixelIcon emoji={t.emoji} size={44} />
            <span className="option-name">{t.name}</span>
            <span className="option-desc">{t.desc}</span>
          </button>
        ))}
      </div>
      <button className="btn btn-back" onClick={onBack}>← 返回</button>
    </div>
  )
}
