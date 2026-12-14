import { useEffect, useState } from 'react'
import { fetchRecords, todayStr } from '../lib/records.js'

// 立体小书：记录 + 分析每天吃的东西
export default function DiaryBook({ user, onClose }) {
  const [records, setRecords] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecords(user).then(({ data }) => {
      setRecords(data || [])
      setLoading(false)
    })
  }, [user])

  const today = todayStr()
  const todayRecords = records.filter((r) => r.eaten_at === today)
  const totalKcal = todayRecords.reduce((s, r) => s + (r.kcal || 0), 0)
  const t = todayRecords.reduce((a, r) => ({
    protein: a.protein + (r.protein || 0),
    carbs: a.carbs + (r.carbs || 0),
    fat: a.fat + (r.fat || 0),
    fiber: a.fiber + (r.fiber || 0),
  }), { protein: 0, carbs: 0, fat: 0, fiber: 0 })

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="diary" onClick={(e) => e.stopPropagation()}>
        <div className={`book ${open ? 'open' : ''}`}>
          <div className="book-cover">
            <div className="cover-title">饮食记录本</div>
            <div className="cover-sub">今天吃了什么</div>
          </div>
          <div className="book-page">
            <div className="page-title">今日记录</div>
            {loading ? (
              <p className="empty-tip">加载中...</p>
            ) : (
              <>
                <div className="page-kcal">今日共 {totalKcal} kcal</div>
                {todayRecords.length === 0 ? (
                  <p className="empty-tip">今天还没记录，去做几道菜吧～</p>
                ) : (
                  <ul className="record-list">
                    {todayRecords.map((r) => (
                      <li key={r.id}>{r.name} · {r.kcal} kcal</li>
                    ))}
                  </ul>
                )}
                <div className="analysis">
                  <div className="an-item">蛋白 <b>{t.protein}g</b></div>
                  <div className="an-item">碳水 <b>{t.carbs}g</b></div>
                  <div className="an-item">脂肪 <b>{t.fat}g</b></div>
                  <div className="an-item">纤维 <b>{t.fiber}g</b></div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="diary-actions">
          <button className="btn btn-small" onClick={() => setOpen(!open)}>{open ? '合上' : '打开记录本'}</button>
          <button className="btn btn-small" onClick={onClose}>关闭</button>
        </div>
      </div>
    </div>
  )
}
