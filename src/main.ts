import { createApp } from 'vue'
import './style.css' // (Keep your existing css import)
import App from './App.vue'
import router from './router' // <--- IMPORT THE ROUTER

const app = createApp(App)

app.use(router) // <--- PLUG IT IN HERE

app.mount('#app')