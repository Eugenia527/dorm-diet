// 工具 / 冰箱等非食物图标，用简单像素画手绘（SVG 渲染）
// 每个字符对应 PALETTE 里的一个颜色，'.' 表示透明
export const PALETTE = {
  k: '#4a3d2e', // 深棕描边
  w: '#f5ecd9', // 米白
  g: '#86a269', // 灰绿
  r: '#bb6a55', // 陶土红
  y: '#d8b464', // 芥末黄
  o: '#d98a3a', // 橙
  b: '#8a6a4a', // 木棕
  s: '#9aa0a8', // 钢灰
  B: '#7f9aa8', // 蓝灰
  d: '#6a7078', // 深钢灰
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
