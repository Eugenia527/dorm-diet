import { useMemo, useState } from 'react'
import { ingredients, categories } from '../data/ingredients.js'
import { generateDishes } from '../data/dishGen.js'
import { tips } from '../data/tips.js'
import { tools } from '../data/tools.js'
import { ART } from '../data/pixelart.js'
import { saveRecord } from '../lib/records.js'
import IngredientCard from './IngredientCard.jsx'
import PixelIcon from './PixelIcon.jsx'
import PixelArt from './PixelArt.jsx'
import RecipeModal from './RecipeModal.jsx'
import CookingModal from './CookingModal.jsx'
import DiaryBook from './DiaryBook.jsx'

const TOOL_ART = { electricpot: ART.pot, ricecooker: ART.ricecooker, gasstove: ART.stove, none: ART.none }

const NUTRI = [
  { key: 'protein', label: '蛋白', color: '#8fb996' },
  { key: 'carbs', label: '碳水', color: '#d9c07a' },
  { key: 'fat', label: '脂肪', color: '#c98a86' },
  { key: 'fiber', label: '纤维', color: '#8fa6c0' },
]
const NUTRI_MAX = { protein: 40, carbs: 60, fat: 20, fiber: 10 }

export default function MainScreen({ tool, hasFridge, onReset, user, onLogout }) {
  const [selected, setSelected] = useState(new Set())
  const [category, setCategory] = useState('全部')
  const [goal, setGoal] = useState(1400)
  const [showTips, setShowTips] = useState(false)
  const [suggested, setSuggested] = useState(null)
  const [picked, setPicked] = useState(new Set())
  const [cookQueue, setCookQueue] = useState([])
  const [cooking, setCooking] = useState(null)
  const [cooked, setCooked] = useState([])
  const [openRecipe, setOpenRecipe] = useState(null)
  const [showDiary, setShowDiary] = useState(false)

  const toolObj = tools.find((t) => t.id === tool)

  const visibleIngredients = useMemo(() => {
    return ingredients.filter((ing) => {
      if (!hasFridge && ing.needsFridge) return false
      if (category !== '全部' && ing.category !== category) return false
      return true
    })
  }, [hasFridge, category])

  const toggleIngredient = (id) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
    setSuggested(null)
    setPicked(new Set())
  }

  const clearIngredients = () => {
    setSelected(new Set())
    setSuggested(null)
    setPicked(new Set())
  }

  const doMatch = () => {
    const dishes = generateDishes([...selected], tool)
    setSuggested(dishes)
    setPicked(new Set())
  }

  const togglePick = (id) => {
    setPicked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const pickedList = suggested ? suggested.filter((r) => picked.has(r.id)) : []
  const pickedKcal = pickedList.reduce((s, r) => s + r.kcal, 0)

  const startCook = (dishes) => {
    if (!dishes.length) return
    setCookQueue(dishes.slice(1))
    setCooking(dishes[0])
  }

  // 一道菜做完：计入本地 + 保存到记录本（Supabase 或游客 localStorage）
  const finishCook = async () => {
    const done = cooking
    setCooked((prev) => [...prev, done])
    await saveRecord(user, {
      name: done.name,
      kcal: done.kcal,
      protein: done.nutrition.protein,
      carbs: done.nutrition.carbs,
      fat: done.nutrition.fat,
      fiber: done.nutrition.fiber,
    })
    if (cookQueue.length > 0) {
      setCooking(cookQueue[0])
      setCookQueue(cookQueue.slice(1))
    } else {
      setCooking(null)
      setPicked(new Set())
    }
  }

  const totalKcal = cooked.reduce((sum, r) => sum + r.kcal, 0)
  const pct = Math.min(100, Math.round((totalKcal / goal) * 100))

  return (
    <div className="screen main-screen">
      <div className="main-header">
        <div className="header-info">
          工具：<PixelArt map={TOOL_ART[tool]} size={18} /> {toolObj.name}
          {' · '}
          <PixelArt map={hasFridge ? ART.fridge : ART.nofridge} size={18} /> {hasFridge ? '有冰箱' : '无冰箱'}
        </div>
        <div className="header-actions">
          <button className="btn btn-small" onClick={() => setShowDiary(true)}>记录本</button>
          <button className="btn btn-small" onClick={onReset}>重新开始</button>
          {user !== 'guest' && <button className="btn btn-small" onClick={onLogout}>退出</button>}
        </div>
      </div>

      {/* 热量目标 */}
      <div className="goal-bar">
        <span>今日热量目标</span>
        {[1200, 1400, 1600].map((g) => (
          <button key={g} className={`chip ${goal === g ? 'active' : ''}`} onClick={() => setGoal(g)}>
            {g} kcal
          </button>
        ))}
      </div>

      {/* 一日摄入可视化进度条 */}
      <div className="calorie-bar">
        <div className="calorie-label">今日已摄入 {totalKcal} / {goal} kcal</div>
        <div className="progress-wrap">
          <div className="progress-bar" style={{ width: `${pct}%` }} />
        </div>
        {cooked.length > 0 && (
          <div className="cooked-list">
            {cooked.map((r, i) => (
              <span key={i} className="chip grey"><PixelIcon id={r.sprite} size={16} /> {r.name}</span>
            ))}
          </div>
        )}
      </div>

      {/* 食材选择区 */}
      <div className="section">
        <div className="section-head">
          <h3 className="section-title">选食材（已选 {selected.size} 种，悬停 / 长按看信息）</h3>
          {selected.size > 0 && (
            <button className="btn btn-small" onClick={clearIngredients}>一键清空</button>
          )}
        </div>
        <div className="filter-bar">
          {categories.map((c) => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="ing-grid">
          {visibleIngredients.map((ing) => (
            <IngredientCard
              key={ing.id}
              ing={ing}
              selected={selected.has(ing.id)}
              onToggle={toggleIngredient}
            />
          ))}
        </div>
      </div>

      {/* 搭配按钮 */}
      <div className="match-bar">
        <button className="btn btn-match" disabled={selected.size === 0} onClick={doMatch}>
          搭配一下
        </button>
      </div>

      {/* 搭配结果 */}
      {suggested !== null && (
        <div className="section">
          <div className="section-head">
            <h3 className="section-title">能组合出的菜（{suggested.length} 道，已按均衡度排序，点菜名看做法）</h3>
          </div>
          {suggested.length === 0 ? (
            <p className="empty-tip">这几种食材在当前工具下凑不出菜，再选几样试试～</p>
          ) : (
            <div className="recipe-list">
              {suggested.map((r, idx) => (
                <div key={r.id} className="recipe-card" onClick={() => setOpenRecipe(r)}>
                  <PixelIcon id={r.sprite} size={40} />
                  <div className="recipe-info">
                    <div className="recipe-name">
                      {r.name}
                      {idx === 0 && <span className="tag">推荐</span>}
                      <span className="tag">{r.tag}</span>
                      {cooked.some((c) => c.id === r.id) && <span className="tag done">已做</span>}
                    </div>
                    <div className="recipe-meta">{r.kcal} kcal · {r.time}</div>
                    <div className="nutri-row">
                      {NUTRI.map((n) => (
                        <div key={n.key} className="nutri-item">
                          <span>{n.label}</span>
                          <div className="nutri-bar">
                            <div
                              className="nutri-fill"
                              style={{
                                width: `${Math.min(100, (r.nutrition[n.key] / NUTRI_MAX[n.key]) * 100)}%`,
                                background: n.color,
                              }}
                            />
                          </div>
                          <span>{r.nutrition[n.key]}g</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button
                    className={`btn btn-small ${picked.has(r.id) ? 'picked' : ''}`}
                    onClick={(e) => { e.stopPropagation(); togglePick(r.id) }}
                  >
                    {picked.has(r.id) ? '✓ 已选' : '选择'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {suggested.length > 0 && (
            <div className="cook-bar">
              <span className="cook-bar-info">已选 {pickedList.length} 道 · 合计 {pickedKcal} kcal</span>
              <button
                className="btn btn-match"
                disabled={pickedList.length === 0}
                onClick={() => startCook(pickedList)}
              >
                烹饪（{pickedList.length}）
              </button>
            </div>
          )}
        </div>
      )}

      {/* 卫健委小贴士 */}
      <div className="tips-section">
        <button className="btn btn-small" onClick={() => setShowTips(!showTips)}>
          卫健委小贴士 {showTips ? '▲' : '▼'}
        </button>
        {showTips && (
          <div className="tips-list">
            {tips.map((t) => (
              <div key={t.title} className="tip-item">
                <b>{t.title}：</b>{t.content}
              </div>
            ))}
          </div>
        )}
      </div>

      {openRecipe && <RecipeModal recipe={openRecipe} onClose={() => setOpenRecipe(null)} />}
      {cooking && <CookingModal recipe={cooking} onClose={finishCook} />}
      {showDiary && <DiaryBook user={user} onClose={() => setShowDiary(false)} />}
    </div>
  )
}
