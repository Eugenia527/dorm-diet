// 工具 / 冰箱等非食物图标，用简单像素画手绘（SVG 渲染）
// 每个字符对应 PALETTE 里的一个颜色，'.' 表示透明
export const PALETTE = {
  k: '#463f5a', // 深紫描边
  w: '#f6f2fb', // 浅紫白
  g: '#9a85c9', // 熏衣紫
  r: '#c77b6e', // 玫红（火苗/斜杠）
  y: '#d8a04a', // 橙黄（火苗）
  o: '#d98a3a', // 橙
  b: '#9a85b8', // 紫棕
  s: '#b9aed6', // 浅紫灰（蒸汽）
  B: '#8ea3c0', // 蓝灰
  d: '#7c7490', // 紫灰
}

// 锅（带蒸汽）
const pot = [
  '..s..s..s...',
  '.kkkkkkkkk..',
  'kwwwwwwwwwk.',
  'kwwwwwwwwwk.',
  'kwwwwwwwwwk.',
  'kwwwwwwwwwk.',
  'kkkkkkkkkkk.',
  '............',
  '............',
  '............',
  '............',
  '............',
]

// 电饭煲
const ricecooker = [
  '.kkkkkkkkk..',
  'kwwwwwwwwwk.',
  'kwwwwwwwwwk.',
  'kwwkkkkkwwk.',
  'kwwwwwwwwwk.',
  'kwwwwwwwwwk.',
  'kkkkkkkkkkk.',
  '...kkkkk....',
  '............',
  '............',
  '............',
  '............',
]

// 燃气灶（带火苗）
const stove = [
  '...kkkkkk...',
  '..kwwwwwwk..',
  '..kwwwwwwk..',
  '..kkkkkkk...',
  '..kwwwwwwk..',
  '..kwwwwwwk..',
  '..kkkkkkk...',
  '...krrrk....',
  '...kyyyk....',
  '....kkk.....',
  '............',
  '............',
]

// 啥也没有（圆圈 + 斜杠）
const none = [
  '..kkkkkkk...',
  '.kwwwwwwwk..',
  '.kwwwwwwwk..',
  '.kwkkwwwwk..',
  '.kwwkkwwwk..',
  '.kwwwkkwwk..',
  '.kwwwwkkwk..',
  '.kwwwwwwwk..',
  '..kkkkkkk...',
  '............',
  '............',
  '............',
]

// 有冰箱
const fridge = [
  '.kkkkkkkkk..',
  '.kwwwwwwwk..',
  '.kwwwwwwwk..',
  '.kwwwwwwwk..',
  '.kkkkkkkkk..',
  '.kwwwwwwwk..',
  '.kwwwwwwwk..',
  '.kwwwwwwwk..',
  '.kkkkkkkkk..',
  '............',
  '............',
  '............',
]

// 无冰箱（冰箱 + 红色斜杠）
const nofridge = [
  '.kkkkkkkkk..',
  '.kwwwwwwwk..',
  '.kwwwwrrwk..',
  '.kwwwrrwwk..',
  '.kwwrrwwwk..',
  '.kkrrrrkkk..',
  '.kwwwrrwwk..',
  '.kwwwwwwwk..',
  '.kkkkkkkkk..',
  '............',
  '............',
  '............',
]

export const ART = {
  pot, ricecooker, stove, none, fridge, nofridge,
}
