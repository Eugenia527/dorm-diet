import { supabase } from './supabase.js'

const GUEST_KEY = 'dorm_diet_guest_records'

// 今天的日期字符串，如 2026-12-14
export function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

// 保存一条饮食记录：已登录写 Supabase，游客写 localStorage
export async function saveRecord(user, rec) {
  const row = { ...rec, eaten_at: rec.eaten_at || todayStr() }
  if (user && user !== 'guest') {
    const { error } = await supabase.from('food_records').insert({ ...row, user_id: user.id })
    return { error }
  }
  const list = JSON.parse(localStorage.getItem(GUEST_KEY) || '[]')
  list.push({ id: 'g' + Date.now(), ...row })
  localStorage.setItem(GUEST_KEY, JSON.stringify(list))
  return { error: null }
}

// 读取记录
export async function fetchRecords(user) {
  if (user && user !== 'guest') {
    const { data, error } = await supabase
      .from('food_records')
      .select('*')
      .order('created_at', { ascending: false })
    return { data: data || [], error }
  }
  const list = JSON.parse(localStorage.getItem(GUEST_KEY) || '[]')
  return { data: list, error: null }
}
