import { tools } from '../data/tools.js'
import PixelArt from './PixelArt.jsx'
import { ART } from '../data/pixelart.js'

const artMap = { electricpot: ART.pot, ricecooker: ART.ricecooker, gasstove: ART.stove, none: ART.none }

export default function ToolPicker({ onPick, onBack }) {
  return (
    <div className="screen">
      <h2 className="step-title">① 宿舍有什么工具？</h2>
      <div className="card-grid">
        {tools.map((t) => (
          <button key={t.id} className="option-card" onClick={() => onPick(t.id)}>
            <PixelArt map={artMap[t.id]} size={44} />
            <span className="option-name">{t.name}</span>
            <span className="option-desc">{t.desc}</span>
          </button>
        ))}
      </div>
      <button className="btn btn-back" onClick={onBack}>← 返回</button>
    </div>
  )
}
