import { createApp } from 'vue'
import { createZeros } from '@zeros/ui'
import App from './App.vue'
import router from './router'

createApp(App).use(createZeros()).use(router).mount('#app')
