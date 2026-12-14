import PixelIcon from './PixelIcon.jsx'

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="screen welcome">
      <div className="welcome-logo"><PixelIcon emoji="🍳" size={72} /></div>
      <div className="welcome-en">DORM DIET</div>
      <h1 className="welcome-title">宿舍减脂餐搭配</h1>
      <p className="welcome-sub">宿舍减脂三难题：工具少 · 不知道吃啥 · 食材不会存</p>
      <p className="welcome-desc">选工具 → 选冰箱 → 点食材 → 出食谱，一条龙帮你搭配</p>
      <button className="btn" onClick={onStart}>开始搭配</button>
      <p className="welcome-foot">食谱参考国家卫健委《成人肥胖食养指南（2024年版）》</p>
    </div>
  )
}
