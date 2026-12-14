import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base 用相对路径，这样 GitHub Pages 部署的时候静态资源能正常加载
export default defineConfig({
  plugins: [react()],
  base: './',
})
