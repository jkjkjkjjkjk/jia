import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// 打印环境变量信息
console.log('环境变量配置:')
console.log('应用标题:', import.meta.env.VITE_APP_TITLE)
console.log('应用版本:', import.meta.env.VITE_APP_VERSION)
console.log('API基础URL:', import.meta.env.VITE_API_BASE_URL)
console.log('当前环境:', import.meta.env.VITE_APP_ENV)
console.log('调试模式:', import.meta.env.VITE_APP_DEBUG)

createApp(App).mount('#app')