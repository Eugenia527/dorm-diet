import { ingredients } from '../data/ingredients.js'

// 食谱详情弹窗：食材 + 分步教程
export default function RecipeModal({ recipe, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-emoji">{recipe.emoji}</span>
          <div>
            <div className="modal-name">{recipe.name}</div>
            <div className="recipe-meta">🔥 {recipe.kcal} kcal · ⏱ {recipe.time}</div>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="modal-ingredients">
            <b>所需食材：</b>
            <div className="chip-row">
              {recipe.ingredients.map((id) => {
                const ing = ingredients.find((i) => i.id === id)
                return <span key={id} className="chip">{ing.emoji} {ing.name}</span>
              })}
            </div>
          </div>
          <div className="modal-steps">
            <b>做法：</b>
            <ol>
              {recipe.steps.map((s, i) => <li key={i}>{s}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
