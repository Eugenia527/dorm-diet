import { useMemo, useState } from 'react'
import { ingredients, categories } from '../data/ingredients.js'
import { recipes } from '../data/recipes.js'
import { tips } from '../data/tips.js'
import { tools } from '../data/tools.js'
import IngredientCard from './IngredientCard.jsx'
import PixelIcon from './PixelIcon.jsx'
import RecipeModal from './RecipeModal.jsx'

export default function MainScreen({ tool, hasFridge, onReset }) {
  const [selected, setSelected] = useState(new Set())
  const [category, setCategory] = useState('全部')
  const [goal, setGoal] = useState(1400)
  const [showTips, setShowTips] = useState(false)
  const [openRecipe, setOpenRecipe] = useState(null)

  const toolObj = tools.find((t) => t.id === tool)

  // 根据「有无冰箱 + 类别」过滤食材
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
  }

  // 匹配：工具符合 + 所需食材都选齐了，全部列出来（一顿可以多道）
  const matched = useMemo(() => {
    return recipes.filter((r) => {
      if (!r.tools.includes(tool)) return false
      return r.ingredients.every((id) => selected.has(id))
    })
  }, [selected, tool])

  // 差一样食材就能做的，提示还缺什么
  const nearMiss = useMemo(() => {
    return recipes.filter((r) => {
      if (!r.tools.includes(tool)) return false
      const missing = r.ingredients.filter((id) => !selected.has(id))
      return missing.length === 1
    })
  }, [selected, tool])

  const totalKcal = matched.reduce((sum, r) => sum + r.kcal, 0)

  return (
    <div className="screen main-screen">
      <div className="main-header">
        <div className="header-info">
          工具：{toolObj.emoji} {toolObj.name} · {hasFridge ? '🧊 有冰箱' : '🚫 无冰箱'}
        </div>
        <button className="btn btn-small" onClick={onReset}>重新开始</button>
      </div>

      {/* 热量目标（参考卫健委的分档） */}
      <div className="goal-bar">
        <span>今日热量目标</span>
        {[1200, 1400, 1600].map((g) => (
          <button key={g} className={`chip ${goal === g ? 'active' : ''}`} onClick={() => setGoal(g)}>
            {g} kcal
          </button>
        ))}
        <span className="goal-progress">已选食谱合计 {totalKcal} / {goal} kcal</span>
      </div>

      {/* 食材选择区 */}
      <div className="section">
        <h3 className="section-title">🥬 选食材（已选 {selected.size} 种，鼠标悬停 / 长按看储存信息）</h3>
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

      {/* 匹配食谱区：选什么给什么，一顿可多道 */}
      <div className="section">
        <h3 className="section-title">🍳 这些食材能做的食谱（{matched.length} 道，可多道一起搭）</h3>
        {matched.length === 0 ? (
          <p className="empty-tip">还没凑够一道菜，先多选几样食材吧～</p>
        ) : (
          <div className="recipe-list">
            {matched.map((r) => (
              <div key={r.id} className="recipe-card" onClick={() => setOpenRecipe(r)}>
                <PixelIcon emoji={r.emoji} size={30} />
                <div className="recipe-info">
                  <div className="recipe-name">{r.name} <span className="tag">{r.tag}</span></div>
                  <div className="recipe-meta">🔥 {r.kcal} kcal · ⏱ {r.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {nearMiss.length > 0 && (
          <div className="near-miss">
            <span>还差 1 样就能做：</span>
            {nearMiss.map((r) => {
              const missId = r.ingredients.find((id) => !selected.has(id))
              const missIng = ingredients.find((i) => i.id === missId)
              return <span key={r.id} className="chip grey">{r.name}（缺 {missIng.name}）</span>
            })}
          </div>
        )}
      </div>

      {/* 卫健委小贴士 */}
      <div className="tips-section">
        <button className="btn btn-small" onClick={() => setShowTips(!showTips)}>
          📖 卫健委小贴士 {showTips ? '▲' : '▼'}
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
    </div>
  )
}
