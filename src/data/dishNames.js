// 命名表：给特定食材组合一个更好听的菜名。
// key 用「排序后的食材 id 用 + 连接」，这样顺序不会写错。
const key = (...ids) => [...ids].sort().join('+')

export const DISH_NAMES = {
  // ---- 单品 ----
  egg: '水蒸蛋',
  potato: '土豆泥',
  broccoli: '白灼西兰花',

  // ---- 双拼 ----
  [key('egg', 'tofu')]: '鸡蛋抱豆腐',
  [key('egg', 'shrimp')]: '虾仁蒸蛋',
  [key('egg', 'tomato')]: '番茄炒蛋',
  [key('egg', 'cucumber')]: '黄瓜炒蛋',
  [key('egg', 'broccoli')]: '西兰花炒蛋',
  [key('egg', 'bellpepper')]: '彩椒炒蛋',
  [key('egg', 'carrot')]: '胡萝卜炒蛋',
  [key('broccoli', 'shrimp')]: '西兰花虾仁',
  [key('tomato', 'tofu')]: '番茄豆腐',
  [key('spinach', 'tofu')]: '菠菜豆腐汤',
  [key('tomato', 'beef')]: '番茄牛肉汤',
  [key('cucumber', 'shrimp')]: '黄瓜虾仁',
  [key('corn', 'shrimp')]: '玉米虾仁',
  [key('tofu', 'shrimp')]: '虾仁豆腐',
  [key('mushroom', 'tofu')]: '香菇豆腐',
  [key('enoki', 'tofu')]: '金针菇豆腐汤',
  [key('tomato', 'chickenbreast')]: '番茄鸡胸',
  [key('broccoli', 'chickenbreast')]: '西兰花鸡胸',
  [key('egg', 'chickenbreast')]: '鸡胸蒸蛋',

  // ---- 三拼 ----
  [key('egg', 'tofu', 'shrimp')]: '鸡蛋豆腐虾仁',
  [key('egg', 'tomato', 'tofu')]: '番茄鸡蛋豆腐汤',
  [key('egg', 'broccoli', 'shrimp')]: '西兰花虾仁蒸蛋',
  [key('egg', 'chickenbreast', 'broccoli')]: '鸡胸西兰花蒸蛋',
  [key('tomato', 'tofu', 'shrimp')]: '番茄豆腐虾仁汤',
  [key('egg', 'cucumber', 'tofu')]: '黄瓜豆腐蛋汤',
}
