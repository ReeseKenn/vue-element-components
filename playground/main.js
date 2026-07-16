import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import PersonalComponents from '../packages'
import './style.css'

createApp(App).use(ElementPlus).use(PersonalComponents).mount('#app')
