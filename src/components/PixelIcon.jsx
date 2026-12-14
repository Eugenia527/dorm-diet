import { spriteUrl } from '../data/sprites.js'

// 像素图标：根据 id 查找对应的食物像素图并放大显示
export default function PixelIcon({ id, size = 32 }) {
  const url = spriteUrl(id)
  if (!url) {
    return (
      <span className="pixel-tile" style={{ width: size, height: size, fontSize: Math.round(size * 0.5) }}>
        ·
      </span>
    )
  }
  return (
    <img
      src={url}
      alt=""
      width={size}
      height={size}
      style={{ imageRendering: 'pixelated', display: 'inline-block', verticalAlign: 'middle' }}
    />
  )
}
