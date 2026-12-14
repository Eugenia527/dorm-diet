import { ingredients } from './ingredients.js'
import { NUTRITION } from './nutrition.js'
import { DISH_NAMES } from './dishNames.js'

const ingById = Object.fromEntries(ingredients.map((i) => [i.id, i]))

function nut(id) {
  return NUTRITION[id] || { p: 3, c: 6, f: 1, fib: 1, kcal: 40 }
}

// 累加多种食材的营养
function sum(ids) {
  const acc = { protein: 0, carbs: 0, fat: 0, fiber: 0, kcal: 0 }
  ids.forEach((id) => {
    const n = nut(id)
    acc.protein += n.p; acc.carbs += n.c; acc.fat += n.f; acc.fiber += n.fib; acc.kcal += n.kcal
  })
  return acc
}
const R = (x) => Math.round(x)
const key = (ids) => [...ids].sort().join('+')

function make(ids, name, method, steps) {
  const s = sum(ids)
  return {
    id: key(ids),
    name: DISH_NAMES[key(ids)] || name,
    ingredients: ids,
    sprite: ids[0], // 图标用第一个食材
    kcal: R(s.kcal),
    time: '10分钟',
    nutrition: { protein: R(s.protein), carbs: R(s.carbs), fat: R(s.fat), fiber: R(s.fiber) },
    method,
    tag: s.protein >= 15 ? '高蛋白' : (s.fiber >= 6 ? '高纤维' : '清淡'),
    steps,
  }
}

// 单品菜
function single(ing) {
  if (ing.category === '水果') return make([ing.id], ing.name, '生吃', ['洗净（或去皮）', '切块摆盘'])
  if (ing.category === '主食') return make([ing.id], '蒸' + ing.name, '蒸', ['洗净', '上锅蒸熟', '直接吃'])
  if (['cucumber', 'tofu', 'tomato', 'lettuce', 'cherrytomato'].includes(ing.id))
    return make([ing.id], '凉拌' + ing.name, '拌', ['洗净切好', '加蒜末、生抽、醋', '拌匀即可'])
  return make([ing.id], '水煮' + ing.name, '煮', ['洗净切好', '水开下锅煮熟', '调味出锅'])
}

function isLeafy(ing) {
  return ['spinach', 'lettuce', 'babycabbage', 'waxgourd', 'tomato', 'celery'].includes(ing.id)
}

// 双拼菜
function pair(a, b) {
  if (a.category === '水果' && b.category === '水果')
    return make([a.id, b.id], a.name + b.name + '拼盘', '生吃', ['洗净', '切块装盘'])
  if (a.category === '水果' || b.category === '水果') return null // 水果和菜一般不炒

  if (a.id === 'egg' || b.id === 'egg') {
    const o = a.id === 'egg' ? b : a
    if (o.category === '蛋白') return make([a.id, b.id], o.name + '蒸蛋', '蒸', ['鸡蛋加温水打散过筛', '加' + o.name, '盖保鲜膜蒸 12 分钟'])
    return make([a.id, b.id], o.name + '炒蛋', '炒', ['鸡蛋炒散', '加' + o.name + '翻炒', '调味出锅'])
  }
  if (a.id === 'tofu' || b.id === 'tofu') {
    const o = a.id === 'tofu' ? b : a
    return make([a.id, b.id], o.name + '豆腐', '煮', ['豆腐切块', '加' + o.name + '一起煮', '调味出锅'])
  }
  if (isLeafy(a) || isLeafy(b))
    return make([a.id, b.id], a.name + b.name + '汤', '汤', ['切好食材', '水开下锅煮', '调味出锅'])
  return make([a.id, b.id], a.name + '炒' + b.name, '炒', ['切好食材', '少油下锅炒', '调味出锅'])
}

// 三拼菜：任意三种非水果食材组合
function triple(a, b, c) {
  if (a.category === '水果' || b.category === '水果' || c.category === '水果') return null
  return make([a.id, b.id, c.id], a.name + b.name + c.name, '煮', ['切好食材', '下锅一起烹煮', '调味出锅'])
}

// 烹饪方式 → 适用工具
const TOOL_METHODS = {
  none: ['生吃', '拌'],
  electricpot: ['蒸', '煮', '汤', '生吃', '拌'],
  ricecooker: ['蒸', '煮', '汤', '生吃', '拌'],
  gasstove: ['炒', '蒸', '煮', '汤', '生吃', '拌'],
}

export function generateDishes(selectedIds, tool) {
  const sel = selectedIds.map((id) => ingById[id]).filter(Boolean)
  const dishes = []

  sel.forEach((ing) => dishes.push(single(ing)))
  for (let i = 0; i < sel.length; i++)
    for (let j = i + 1; j < sel.length; j++) {
      const d = pair(sel[i], sel[j])
      if (d) dishes.push(d)
    }
  for (let i = 0; i < sel.length; i++)
    for (let j = i + 1; j < sel.length; j++)
      for (let k = j + 1; k < sel.length; k++) {
        const d = triple(sel[i], sel[j], sel[k])
        if (d) dishes.push(d)
      }

  // 按工具过滤
  const methods = TOOL_METHODS[tool] || TOOL_METHODS.gasstove
  const filtered = dishes.filter((d) => methods.includes(d.method))

  // 按营养均衡度排序：蛋白 + 纤维优先，脂肪靠后
  const score = (d) => d.nutrition.protein + d.nutrition.fiber * 1.5 - d.nutrition.fat
  filtered.sort((a, b) => score(b) - score(a))
  return filtered
}
