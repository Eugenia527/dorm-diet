import { ingredients } from '../data/ingredients.js'
import PixelIcon from './PixelIcon.jsx'

// 食谱详情弹窗：像素菜品图 + 食材 + 分步教程
export default function RecipeModal({ recipe, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-dish">
          <PixelIcon id={recipe.sprite} size={88} />
        </div>
        <div className="modal-title">
          <div className="modal-name">{recipe.name} <span className="tag">{recipe.tag}</span></div>
          <div className="recipe-meta">{recipe.kcal} kcal · {recipe.time}</div>
        </div>

        <div className="modal-body">
          <div className="modal-ingredients">
            <b>所需食材：</b>
            <div className="chip-row">
              {recipe.ingredients.map((id) => {
                const ing = ingredients.find((i) => i.id === id)
                return (
                  <span key={id} className="chip">
                    <PixelIcon id={ing.id} size={18} /> {ing.name}
                  </span>
                )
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
