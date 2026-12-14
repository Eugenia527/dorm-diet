// 健康减脂食谱
// tools: 能做这道菜的工具 id 数组（对应 tools.js）
// ingredients: 需要的食材 id 数组（对应 ingredients.js）
// kcal: 一道菜的估算总热量（数字，用于累加）
// nutrition: 每道菜的蛋白质/碳水/脂肪/膳食纤维（克，估算值），用于营养均衡搭配
export const recipes = [
  {
    id: 'r1', name: '番茄鸡胸肉', emoji: '🍅', tag: '低卡高蛋白',
    tools: ['gasstove', 'electricpot'], ingredients: ['tomato', 'chickenbreast', 'onion'],
    kcal: 280, time: '15分钟', nutrition: { protein: 30, carbs: 10, fat: 8, fiber: 3 },
    steps: ['鸡胸肉切丁，用生抽和黑胡椒腌 10 分钟', '锅里喷一点油，下洋葱和鸡胸肉炒到变色', '加西红柿块炒出汁，盖盖焖 2 分钟即可'],
  },
  {
    id: 'r2', name: '低卡焖菜', emoji: '🥦', tag: '清淡少油',
    tools: ['electricpot', 'gasstove'], ingredients: ['broccoli', 'snowpea', 'carrot', 'shrimp'],
    kcal: 250, time: '8分钟', nutrition: { protein: 22, carbs: 20, fat: 7, fiber: 8 },
    steps: ['虾仁解冻，蔬菜洗净切好', '锅底放一点油，下虾仁炒到变色', '倒入蔬菜，加两勺水，盖盖小火焖 3~5 分钟', '撒黑胡椒和盐出锅'],
  },
  {
    id: 'r3', name: '蒸蛋羹', emoji: '🥚', tag: '卫健委推荐',
    tools: ['ricecooker', 'electricpot'], ingredients: ['egg'],
    kcal: 90, time: '12分钟', nutrition: { protein: 8, carbs: 1, fat: 6, fiber: 0 },
    steps: ['鸡蛋打散，加 1.2 倍温水搅匀', '过筛去掉泡沫，盖上保鲜膜扎几个孔', '水开后蒸 12 分钟，淋一点生抽'],
  },
  {
    id: 'r4', name: '蛋抱豆腐', emoji: '🍥', tag: '低卡高蛋白',
    tools: ['electricpot', 'gasstove'], ingredients: ['silkentofu', 'egg'],
    kcal: 310, time: '10分钟', nutrition: { protein: 22, carbs: 6, fat: 18, fiber: 1 },
    steps: ['嫩豆腐切厚片，少油煎到底部微黄', '淋上蛋液，盖盖焖到半凝固', '淋生抽 + 蚝油 + 水调的酱汁，再焖 2 分钟'],
  },
  {
    id: 'r5', name: '蘑菇豆腐汤', emoji: '🍄', tag: '清淡少油',
    tools: ['electricpot'], ingredients: ['enoki', 'tofu'],
    kcal: 120, time: '10分钟', nutrition: { protein: 9, carbs: 6, fat: 6, fiber: 3 },
    steps: ['豆腐切块，金针菇去根洗净', '水开下豆腐和金针菇煮 5 分钟', '加盐和一点香油调味'],
  },
  {
    id: 'r6', name: '水煮西兰花鸡胸', emoji: '🥦', tag: '低卡高蛋白',
    tools: ['electricpot'], ingredients: ['broccoli', 'chickenbreast'],
    kcal: 260, time: '15分钟', nutrition: { protein: 32, carbs: 10, fat: 6, fiber: 6 },
    steps: ['鸡胸肉煮熟，撕成丝', '西兰花焯水 2 分钟', '摆盘，蘸生抽或撒黑胡椒吃'],
  },
  {
    id: 'r7', name: '白灼虾仁', emoji: '🦐', tag: '高蛋白',
    tools: ['electricpot'], ingredients: ['shrimp', 'onion'],
    kcal: 130, time: '8分钟', nutrition: { protein: 24, carbs: 2, fat: 2, fiber: 1 },
    steps: ['虾仁解冻，锅中水烧开', '放虾仁煮到变色卷起后捞出', '蘸生抽或挤点柠檬汁吃'],
  },
  {
    id: 'r8', name: '菠菜虾仁魔芋面', emoji: '🍜', tag: '高纤饱腹',
    tools: ['electricpot'], ingredients: ['spinach', 'shrimp', 'konjac'],
    kcal: 180, time: '12分钟', nutrition: { protein: 20, carbs: 10, fat: 4, fiber: 5 },
    steps: ['魔芋面过水冲洗一下', '水开下魔芋面和虾仁煮 3 分钟', '加菠菜烫 30 秒，调味出锅'],
  },
  {
    id: 'r9', name: '冬瓜金针菇汤', emoji: '🥒', tag: '清淡少油',
    tools: ['electricpot'], ingredients: ['waxgourd', 'enoki'],
    kcal: 70, time: '8分钟', nutrition: { protein: 4, carbs: 10, fat: 1, fiber: 4 },
    steps: ['冬瓜去皮切片，金针菇去根', '水开下冬瓜煮 3 分钟', '加金针菇再煮 2 分钟，撒盐出锅'],
  },

  // ---------- 电饭煲 ----------
  {
    id: 'r10', name: '番茄鸡胸焖饭', emoji: '🍚', tag: '一锅搞定',
    tools: ['ricecooker'], ingredients: ['brownrice', 'tomato', 'chickenbreast', 'shiitake'],
    kcal: 420, time: '30分钟', nutrition: { protein: 30, carbs: 55, fat: 10, fiber: 5 },
    steps: ['糙米淘洗，加正常煮饭水量', '鸡胸肉切丁腌 10 分钟，西红柿切块，香菇切片', '全部铺在米上，按煮饭键', '跳保温后再焖 5 分钟拌匀'],
  },
  {
    id: 'r11', name: '金针菇牛肉焖饭', emoji: '🍄', tag: '一锅搞定',
    tools: ['ricecooker'], ingredients: ['enoki', 'beef', 'brownrice'],
    kcal: 460, time: '30分钟', nutrition: { protein: 32, carbs: 55, fat: 12, fiber: 4 },
    steps: ['牛肉切薄片，用生抽腌一下', '糙米铺底，铺上牛肉和金针菇', '加生抽、蚝油调味，按煮饭键'],
  },
  {
    id: 'r12', name: '南瓜鸡腿焖饭', emoji: '🎃', tag: '一锅搞定',
    tools: ['ricecooker'], ingredients: ['pumpkin', 'chickenleg', 'brownrice'],
    kcal: 450, time: '30分钟', nutrition: { protein: 28, carbs: 58, fat: 12, fiber: 6 },
    steps: ['鸡腿去皮切块，用生抽和蒜末腌 10 分钟', '南瓜切小块', '糙米铺底，铺南瓜和鸡腿，正常水量煮饭'],
  },
  {
    id: 'r13', name: '酱香豆腐蒸蛋', emoji: '🍥', tag: '卫健委推荐',
    tools: ['ricecooker', 'electricpot'], ingredients: ['silkentofu', 'egg'],
    kcal: 310, time: '12分钟', nutrition: { protein: 20, carbs: 6, fat: 18, fiber: 1 },
    steps: ['嫩豆腐铺在盘底', '鸡蛋加温水打散，倒在豆腐上', '盖保鲜膜扎孔，蒸 12 分钟，淋生抽蚝油'],
  },
  {
    id: 'r14', name: '香菇滑鸡', emoji: '🍄', tag: '一锅搞定',
    tools: ['ricecooker'], ingredients: ['shiitake', 'chickenleg', 'brownrice'],
    kcal: 420, time: '30分钟', nutrition: { protein: 30, carbs: 50, fat: 12, fiber: 4 },
    steps: ['鸡腿去皮切块，香菇切片', '糙米铺底，铺鸡块和香菇', '加生抽调味，按煮饭键'],
  },
  {
    id: 'r15', name: '赤豆糙米饭', emoji: '🫘', tag: '高纤',
    tools: ['ricecooker'], ingredients: ['adzukibean', 'brownrice'],
    kcal: 300, time: '30分钟', nutrition: { protein: 10, carbs: 58, fat: 2, fiber: 8 },
    steps: ['赤小豆提前泡 2 小时', '和糙米一起淘洗', '加适量水按煮饭键'],
  },
  {
    id: 'r16', name: '蒸红薯鸡蛋', emoji: '🍠', tag: '快手',
    tools: ['ricecooker', 'electricpot'], ingredients: ['sweetpotato', 'egg'],
    kcal: 250, time: '20分钟', nutrition: { protein: 10, carbs: 45, fat: 6, fiber: 6 },
    steps: ['红薯和鸡蛋洗干净', '一起放进锅蒸 20 分钟', '蒸熟剥皮就能吃'],
  },

  // ---------- 无工具 ----------
  {
    id: 'r17', name: '蔬菜鸡肉卷', emoji: '🥬', tag: '低碳高蛋白',
    tools: ['none'], ingredients: ['lettuce', 'tomato', 'cucumber', 'egg', 'readychicken'],
    kcal: 280, time: '5分钟', nutrition: { protein: 28, carbs: 15, fat: 10, fiber: 6 },
    steps: ['鸡蛋煮熟切片，即食鸡胸肉撕成丝', '生菜叶洗净当“皮”', '铺上西红柿、黄瓜、鸡蛋、鸡胸肉', '卷起来包紧，对半切开'],
  },
  {
    id: 'r18', name: '酸奶燕麦杯', emoji: '🥛', tag: '快手',
    tools: ['none'], ingredients: ['oats', 'yogurt', 'blueberry'],
    kcal: 260, time: '5分钟', nutrition: { protein: 12, carbs: 40, fat: 6, fiber: 6 },
    steps: ['杯底铺一层燕麦片', '倒一层无糖酸奶', '再铺燕麦和蓝莓，静置一会儿更入味'],
  },
  {
    id: 'r19', name: '金枪鱼三明治', emoji: '🐟', tag: '高蛋白',
    tools: ['none'], ingredients: ['wholewheatbread', 'tuna', 'lettuce'],
    kcal: 300, time: '5分钟', nutrition: { protein: 24, carbs: 35, fat: 8, fiber: 4 },
    steps: ['金枪鱼罐头沥干水', '全麦面包夹生菜和金枪鱼', '对半切即可'],
  },
  {
    id: 'r20', name: '凉拌黄瓜', emoji: '🥒', tag: '快手',
    tools: ['none'], ingredients: ['cucumber', 'onion'],
    kcal: 40, time: '3分钟', nutrition: { protein: 1, carbs: 6, fat: 0, fiber: 2 },
    steps: ['黄瓜拍碎切段', '加蒜末、生抽、一点醋和黑胡椒', '拌匀即可'],
  },

  // ---------- 燃气灶 ----------
  {
    id: 'r21', name: '清炒虾仁', emoji: '🦐', tag: '低卡高蛋白',
    tools: ['gasstove'], ingredients: ['shrimp', 'cucumber', 'carrot'],
    kcal: 200, time: '8分钟', nutrition: { protein: 24, carbs: 8, fat: 6, fiber: 2 },
    steps: ['虾仁解冻，黄瓜胡萝卜切片', '少油下虾仁炒到变色', '加黄瓜胡萝卜翻炒 2 分钟，调味'],
  },
  {
    id: 'r22', name: '彩椒鸡胸', emoji: '🫑', tag: '卫健委推荐',
    tools: ['gasstove', 'electricpot'], ingredients: ['bellpepper', 'chickenbreast', 'onion'],
    kcal: 250, time: '10分钟', nutrition: { protein: 30, carbs: 12, fat: 8, fiber: 4 },
    steps: ['鸡胸肉切丁腌 10 分钟，彩椒切块', '少油炒鸡胸肉到变色', '加彩椒和洋葱翻炒 3 分钟'],
  },
  {
    id: 'r23', name: '清炒荷兰豆', emoji: '🫛', tag: '清淡少油',
    tools: ['gasstove'], ingredients: ['snowpea', 'onion'],
    kcal: 90, time: '8分钟', nutrition: { protein: 6, carbs: 12, fat: 3, fiber: 4 },
    steps: ['荷兰豆去筋洗净', '少油爆香蒜末', '下荷兰豆翻炒 3 分钟，撒盐出锅'],
  },
  {
    id: 'r24', name: '番茄牛肉汤', emoji: '🍲', tag: '高蛋白',
    tools: ['gasstove', 'electricpot'], ingredients: ['tomato', 'beef'],
    kcal: 250, time: '20分钟', nutrition: { protein: 26, carbs: 10, fat: 10, fiber: 3 },
    steps: ['牛肉切片焯水', '西红柿炒出汁，加水煮开', '下牛肉煮 10 分钟，调味'],
  },
]
