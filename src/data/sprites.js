// 用 Vite 的 import.meta.glob 一次性引入所有食物像素图
// files 结构：{ '../assets/sprites/tomato.png': '/assets/tomato-xxxx.png', ... }
const files = import.meta.glob('../assets/sprites/*.png', { eager: true, import: 'default' })

const byFile = {}
for (const [path, url] of Object.entries(files)) {
  byFile[path.split('/').pop().replace('.png', '')] = url
}

// id → 素材文件名（不带 .png）
export const SPRITE = {
  // ---- 蔬菜 ----
  tomato: 'tomato', cucumber: 'cucumber', carrot: 'carrot', onion: 'onion_brown',
  radish: 'radish', pumpkin: 'pumpkin', yam: 'yam',
  greenpepper: 'bell_pepper_green', bellpepper: 'bell_pepper_red',
  broccoli: 'broccoli', lettuce: 'lettuce', spinach: 'spinach', babycabbage: 'cabbage',
  celery: 'celery', enoki: 'mushroom', shiitake: 'mushroom', mushroom: 'mushroom',
  snowpea: 'pea_pod', asparagus: 'asparagus', waxgourd: 'squash',
  beansprout: 'scallions', cherrytomato: 'tomato',
  // ---- 主食 ----
  potato: 'potato', sweetpotato: 'yam', purplesweetpotato: 'ube', corn: 'corn',
  oats: 'rice_cracker', quinoa: 'rice_ball', brownrice: 'rice_ball',
  buckwheat: 'macaroni', pasta: 'macaroni', wholewheatbread: 'bread_loaf_brown',
  konjac: 'macaroni', adzukibean: 'garbanzo_beans',
  // ---- 蛋白 ----
  egg: 'egg_whole_white', luedan: 'egg_whole_brown', readychicken: 'chicken_nuggets',
  tuna: 'canned_food_1', chickpea: 'canned_food_2', soymilkpowder: 'canned_food_3',
  milk: 'icecream_vanilla', yogurt: 'flan', tofu: 'tofu', silkentofu: 'tofu',
  chickenbreast: 'chicken_drumstick_raw', chickenleg: 'chicken_drumstick_cooked',
  shrimp: 'shrimp', beef: 'steak_raw', basa: 'fish_fillet',
  // ---- 水果 ----
  apple: 'apple_red', banana: 'banana', orange: 'orange', pomelo: 'lemon_lime',
  lemon: 'lemon', pear: 'pear', avocado: 'avocado_whole', blueberry: 'blueberries',
  strawberry: 'strawberry', grape: 'grapes_purple', kiwi: 'kiwi',
  // ---- 食谱 ----
  r1: 'tomato', r2: 'broccoli', r3: 'flan', r4: 'tofu', r5: 'soup_mushroom',
  r6: 'broccoli', r7: 'shrimp', r8: 'macaroni', r9: 'soup_pea', r10: 'rice_ball',
  r11: 'rice_ball', r12: 'pumpkin', r13: 'tofu', r14: 'mushroom', r15: 'rice_ball',
  r16: 'yam', r17: 'sandwich', r18: 'icecream_vanilla', r19: 'sandwich', r20: 'cucumber',
  r21: 'shrimp', r22: 'bell_pepper_red', r23: 'pea_pod', r24: 'soup_beet',
  r25: 'shrimp', r26: 'flan', r27: 'broccoli', r28: 'tomato', r29: 'cucumber',
  r30: 'shrimp', r31: 'tofu', r32: 'tofu', r33: 'egg_whole_white', r34: 'soup_beet',
  r35: 'broccoli', r36: 'soup_pea', r37: 'corn', r38: 'potato', r39: 'corn', r40: 'soup_beet',
}

export function spriteUrl(id) {
  return byFile[SPRITE[id]] || null
}
