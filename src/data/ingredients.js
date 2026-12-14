// 食材数据
// needsFridge: true 表示需要冰箱（冷藏/冷冻），false 表示常温/阴凉就能放
// kcal 是每 100g 的估算值，标了单位（个/袋/罐）的按单个算
export const ingredients = [
  // ---------- 蔬菜 ----------
  { id: 'tomato', name: '西红柿', emoji: '🍅', category: '蔬菜', kcal: '18', needsFridge: false, storage: '常温', storageDays: '3-5天', benefit: '维C高、低热量' },
  { id: 'cucumber', name: '黄瓜', emoji: '🥒', category: '蔬菜', kcal: '15', needsFridge: false, storage: '常温', storageDays: '3-5天', benefit: '补水、几乎零卡' },
  { id: 'carrot', name: '胡萝卜', emoji: '🥕', category: '蔬菜', kcal: '39', needsFridge: false, storage: '常温', storageDays: '7-14天', benefit: '胡萝卜素护眼' },
  { id: 'onion', name: '洋葱', emoji: '🧅', category: '蔬菜', kcal: '40', needsFridge: false, storage: '阴凉', storageDays: '15天+', benefit: '抗氧化、增香' },
  { id: 'radish', name: '白萝卜', emoji: '⚪', category: '蔬菜', kcal: '16', needsFridge: false, storage: '常温', storageDays: '7天', benefit: '助消化、通气' },
  { id: 'pumpkin', name: '南瓜', emoji: '🎃', category: '蔬菜', kcal: '23', needsFridge: false, storage: '阴凉', storageDays: '1-2月', benefit: '高纤维、扛饿' },
  { id: 'yam', name: '山药', emoji: '🥔', category: '蔬菜', kcal: '57', needsFridge: false, storage: '阴凉', storageDays: '15天+', benefit: '健脾养胃' },
  { id: 'greenpepper', name: '青椒', emoji: '🫑', category: '蔬菜', kcal: '22', needsFridge: true, storage: '冷藏', storageDays: '7天', benefit: '维C高' },
  { id: 'bellpepper', name: '彩椒', emoji: '🫑', category: '蔬菜', kcal: '26', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '维C高' },
  { id: 'broccoli', name: '西兰花', emoji: '🥦', category: '蔬菜', kcal: '34', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '高纤高维C' },
  { id: 'lettuce', name: '生菜', emoji: '🥬', category: '蔬菜', kcal: '15', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '低卡、做沙拉' },
  { id: 'spinach', name: '菠菜', emoji: '🥬', category: '蔬菜', kcal: '23', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '补铁、叶酸' },
  { id: 'babycabbage', name: '娃娃菜', emoji: '🥬', category: '蔬菜', kcal: '13', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '低卡清甜' },
  { id: 'celery', name: '芹菜', emoji: '🥬', category: '蔬菜', kcal: '16', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '膳食纤维' },
  { id: 'enoki', name: '金针菇', emoji: '🍄', category: '蔬菜', kcal: '26', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '低卡高纤' },
  { id: 'shiitake', name: '香菇', emoji: '🍄', category: '蔬菜', kcal: '26', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '增鲜、B族维生素' },
  { id: 'mushroom', name: '口蘑', emoji: '🍄', category: '蔬菜', kcal: '22', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '焖菜常用' },
  { id: 'snowpea', name: '荷兰豆', emoji: '🫛', category: '蔬菜', kcal: '42', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '植物蛋白' },
  { id: 'asparagus', name: '芦笋', emoji: '🎋', category: '蔬菜', kcal: '20', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '高叶酸' },
  { id: 'waxgourd', name: '冬瓜', emoji: '🥒', category: '蔬菜', kcal: '12', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '刮油、低卡' },
  { id: 'beansprout', name: '豆芽', emoji: '🌱', category: '蔬菜', kcal: '18', needsFridge: true, storage: '冷藏', storageDays: '2-3天', benefit: '低卡高纤' },
  { id: 'cherrytomato', name: '圣女果', emoji: '🍅', category: '蔬菜', kcal: '25', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '低卡零食' },

  // ---------- 主食 ----------
  { id: 'potato', name: '土豆', emoji: '🥔', category: '主食', kcal: '77', needsFridge: false, storage: '阴凉', storageDays: '15天+', benefit: '耐存、扛饿' },
  { id: 'sweetpotato', name: '红薯', emoji: '🍠', category: '主食', kcal: '86', needsFridge: false, storage: '阴凉', storageDays: '15天+', benefit: '高纤维、通便' },
  { id: 'purplesweetpotato', name: '紫薯', emoji: '🍠', category: '主食', kcal: '82', needsFridge: false, storage: '阴凉', storageDays: '15天+', benefit: '花青素抗氧化' },
  { id: 'corn', name: '玉米', emoji: '🌽', category: '主食', kcal: '112', needsFridge: false, storage: '常温/冷藏', storageDays: '2-5天', benefit: '粗粮、膳食纤维' },
  { id: 'oats', name: '燕麦片', emoji: '🌾', category: '主食', kcal: '367', needsFridge: false, storage: '阴凉干燥', storageDays: '数月', benefit: '控血糖、扛饿' },
  { id: 'quinoa', name: '藜麦', emoji: '🌾', category: '主食', kcal: '360', needsFridge: false, storage: '阴凉干燥', storageDays: '数月', benefit: '完全蛋白' },
  { id: 'brownrice', name: '糙米', emoji: '🍚', category: '主食', kcal: '350', needsFridge: false, storage: '阴凉干燥', storageDays: '数月', benefit: '低GI主食' },
  { id: 'buckwheat', name: '荞麦面', emoji: '🍜', category: '主食', kcal: '330', needsFridge: false, storage: '阴凉干燥', storageDays: '数月', benefit: '低GI、控糖' },
  { id: 'pasta', name: '意面', emoji: '🍝', category: '主食', kcal: '350', needsFridge: false, storage: '阴凉干燥', storageDays: '数月', benefit: '扛饿、耐煮' },
  { id: 'wholewheatbread', name: '全麦面包', emoji: '🍞', category: '主食', kcal: '250', needsFridge: false, storage: '常温', storageDays: '3天', benefit: '低GI主食' },
  { id: 'konjac', name: '魔芋面', emoji: '🍜', category: '主食', kcal: '6', needsFridge: false, storage: '常温袋装', storageDays: '数月', benefit: '几乎零卡' },
  { id: 'adzukibean', name: '赤小豆', emoji: '🫘', category: '主食', kcal: '324', needsFridge: false, storage: '阴凉干燥', storageDays: '数月', benefit: '祛湿、高纤' },

  // ---------- 蛋白 ----------
  { id: 'egg', name: '鸡蛋', emoji: '🥚', category: '蛋白', kcal: '68/个', needsFridge: false, storage: '常温/冷藏', storageDays: '7-15天', benefit: '优质蛋白、饱腹' },
  { id: 'luedan', name: '卤蛋', emoji: '🥚', category: '蛋白', kcal: '80/个', needsFridge: false, storage: '常温', storageDays: '数月', benefit: '即食、方便' },
  { id: 'readychicken', name: '即食鸡胸肉', emoji: '🍗', category: '蛋白', kcal: '130/袋', needsFridge: false, storage: '常温', storageDays: '数月', benefit: '开袋即食高蛋白' },
  { id: 'tuna', name: '金枪鱼罐头', emoji: '🐟', category: '蛋白', kcal: '100/罐', needsFridge: false, storage: '常温', storageDays: '数月', benefit: '高蛋白 + Omega-3' },
  { id: 'chickpea', name: '鹰嘴豆罐头', emoji: '🫘', category: '蛋白', kcal: '120', needsFridge: false, storage: '常温', storageDays: '数月', benefit: '植物蛋白 + 纤维' },
  { id: 'soymilkpowder', name: '豆浆粉', emoji: '🥛', category: '蛋白', kcal: '400', needsFridge: false, storage: '阴凉干燥', storageDays: '数月', benefit: '植物蛋白' },
  { id: 'milk', name: '牛奶', emoji: '🥛', category: '蛋白', kcal: '54/100ml', needsFridge: true, storage: '冷藏', storageDays: '3-5天', benefit: '补钙' },
  { id: 'yogurt', name: '无糖酸奶', emoji: '🥛', category: '蛋白', kcal: '60', needsFridge: true, storage: '冷藏', storageDays: '7天', benefit: '益生菌、助消化' },
  { id: 'tofu', name: '豆腐', emoji: '🧊', category: '蛋白', kcal: '76', needsFridge: true, storage: '冷藏', storageDays: '2-3天', benefit: '植物蛋白' },
  { id: 'silkentofu', name: '嫩豆腐', emoji: '🍥', category: '蛋白', kcal: '50', needsFridge: true, storage: '冷藏', storageDays: '2-3天', benefit: '嫩滑低卡' },
  { id: 'chickenbreast', name: '鸡胸肉', emoji: '🍗', category: '蛋白', kcal: '118', needsFridge: true, storage: '冷冻', storageDays: '1-2月', benefit: '减脂必备高蛋白' },
  { id: 'chickenleg', name: '鸡腿', emoji: '🍗', category: '蛋白', kcal: '180', needsFridge: true, storage: '冷冻', storageDays: '1-2月', benefit: '高蛋白' },
  { id: 'shrimp', name: '虾仁', emoji: '🦐', category: '蛋白', kcal: '90', needsFridge: true, storage: '冷冻', storageDays: '1-2月', benefit: '高蛋白低脂' },
  { id: 'beef', name: '牛肉', emoji: '🥩', category: '蛋白', kcal: '125', needsFridge: true, storage: '冷冻', storageDays: '1-2月', benefit: '补铁' },
  { id: 'basa', name: '巴沙鱼', emoji: '🐟', category: '蛋白', kcal: '90', needsFridge: true, storage: '冷冻', storageDays: '1-2月', benefit: '低脂嫩' },

  // ---------- 水果 ----------
  { id: 'apple', name: '苹果', emoji: '🍎', category: '水果', kcal: '52', needsFridge: false, storage: '常温', storageDays: '7天', benefit: '果胶助饱腹' },
  { id: 'banana', name: '香蕉', emoji: '🍌', category: '水果', kcal: '89', needsFridge: false, storage: '常温', storageDays: '3-5天', benefit: '补钾、方便' },
  { id: 'orange', name: '橙子', emoji: '🍊', category: '水果', kcal: '47', needsFridge: false, storage: '常温', storageDays: '7-10天', benefit: '维C' },
  { id: 'pomelo', name: '柚子', emoji: '🍊', category: '水果', kcal: '42', needsFridge: false, storage: '常温', storageDays: '2-4周', benefit: '低糖高维C' },
  { id: 'lemon', name: '柠檬', emoji: '🍋', category: '水果', kcal: '29', needsFridge: false, storage: '常温', storageDays: '2周', benefit: '泡水、提味' },
  { id: 'pear', name: '梨', emoji: '🍐', category: '水果', kcal: '50', needsFridge: false, storage: '常温', storageDays: '5-7天', benefit: '润肺' },
  { id: 'avocado', name: '牛油果', emoji: '🥑', category: '水果', kcal: '160', needsFridge: false, storage: '常温后熟', storageDays: '3-5天', benefit: '优质脂肪' },
  { id: 'blueberry', name: '蓝莓', emoji: '🫐', category: '水果', kcal: '57', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '花青素护眼' },
  { id: 'strawberry', name: '草莓', emoji: '🍓', category: '水果', kcal: '32', needsFridge: true, storage: '冷藏', storageDays: '2-3天', benefit: '维C低卡' },
  { id: 'grape', name: '葡萄', emoji: '🍇', category: '水果', kcal: '69', needsFridge: true, storage: '冷藏', storageDays: '5-7天', benefit: '抗氧化' },
  { id: 'kiwi', name: '猕猴桃', emoji: '🥝', category: '水果', kcal: '61', needsFridge: true, storage: '冷藏', storageDays: '1-2周', benefit: '维C高' },
]

// 类别顺序，用于筛选标签
export const categories = ['全部', '蔬菜', '主食', '蛋白', '水果']
