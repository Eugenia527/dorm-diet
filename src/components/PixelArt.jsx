import { PALETTE } from '../data/pixelart.js'

// 手绘像素图：用 SVG 的 rect 一格一格画出来（用于工具/冰箱等）
export default function PixelArt({ map, size = 32 }) {
  const rows = map.length
  const cols = map[0].length
  const rects = []
  map.forEach((row, y) => {
    ;[...row].forEach((ch, x) => {
      const c = PALETTE[ch]
      if (c) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.06} height={1.06} fill={c} />)
    })
  })
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cols} ${rows}`}
      shapeRendering="crispEdges"
      style={{ imageRendering: 'pixelated', display: 'inline-block', verticalAlign: 'middle' }}
    >
      {rects}
    </svg>
  )
}
