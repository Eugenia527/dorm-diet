import { useEffect, useMemo, useState } from 'react'
import { fetchRecords, todayStr } from '../lib/records.js'

const NUTRI = [
  { key: 'protein', label: '蛋白', color: '#8fb996', max: 60 },
  { key: 'carbs', label: '碳水', color: '#d9c07a', max: 100 },
  { key: 'fat', label: '脂肪', color: '#c98a86', max: 40 },
  { key: 'fiber', label: '纤维', color: '#8fa6c0', max: 20 },
]

const fmtDate = (d) => (d ? `${Number(d.slice(5, 7))}月${Number(d.slice(8, 10))}日` : '')

// 立体小书：记录 + 分析每天吃的东西，可翻页看历史
export default function DiaryBook({ user, onClose }) {
  const [records, setRecords] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [dateIdx, setDateIdx] = useState(0)

  useEffect(() => {
    fetchRecords(user).then(({ data }) => {
      setRecords(data || [])
      setLoading(false)
    })
  }, [user])

  // 有记录的日期（倒序），保证今天也在列表里
  const dates = useMemo(() => {
    const s = new Set(records.map((r) => r.eaten_at))
    s.add(todayStr())
    return [...s].sort().reverse()
  }, [records])

  const shownDate = dates[dateIdx] || todayStr()
  const dayRecords = records.filter((r) => r.eaten_at === shownDate)
  const totalKcal = dayRecords.reduce((s, r) => s + (r.kcal || 0), 0)
  const t = dayRecords.reduce((a, r) => ({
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
            <div className="page-title">饮食记录</div>
            {loading ? (
              <p className="empty-tip">加载中...</p>
            ) : (
              <>
                <div className="day-nav">
                  <button className="nav-btn" disabled={dateIdx <= 0} onClick={() => setDateIdx(dateIdx - 1)}>◀</button>
                  <span className="day-label">{fmtDate(shownDate)}</span>
                  <button className="nav-btn" disabled={dateIdx >= dates.length - 1} onClick={() => setDateIdx(dateIdx + 1)}>▶</button>
                </div>

                <div className="page-kcal">共 {totalKcal} kcal</div>
                {dayRecords.length === 0 ? (
                  <p className="empty-tip">这一天还没有记录</p>
                ) : (
                  <ul className="record-list">
                    {dayRecords.map((r) => (
                      <li key={r.id}>{r.name} · {r.kcal} kcal</li>
                    ))}
                  </ul>
                )}

                <div className="chart">
                  {NUTRI.map((n) => (
                    <div key={n.key} className="chart-row">
                      <span className="chart-label">{n.label}</span>
                      <div className="chart-track">
                        <div
                          className="chart-fill"
                          style={{ width: `${Math.min(100, (t[n.key] / n.max) * 100)}%`, background: n.color }}
                        />
                      </div>
                      <span className="chart-val">{t[n.key]}g</span>
                    </div>
                  ))}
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
