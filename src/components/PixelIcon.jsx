import { useEffect, useRef } from 'react'

// 把 emoji 画到低分辨率画布上，再用 image-rendering: pixelated 放大，
// 就能得到像素画效果。PIXEL 越小越"像素"。
const PIXEL = 16

export default function PixelIcon({ emoji, size = 32 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, PIXEL, PIXEL)
    ctx.font = `${PIXEL - 1}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(emoji, PIXEL / 2, PIXEL / 2 + 1)
  }, [emoji])

  return (
    <canvas
      ref={ref}
      width={PIXEL}
      height={PIXEL}
      style={{
        width: size,
        height: size,
        imageRendering: 'pixelated',
        display: 'inline-block',
        verticalAlign: 'middle',
      }}
      aria-hidden="true"
    />
  )
}
