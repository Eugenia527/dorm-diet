import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config.js'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// 是否已经填了真实配置（没填就按游客模式，先不连后端）
export const isConfigured = () => !SUPABASE_URL.includes('YOUR-')
