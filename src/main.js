import './assets/main.css'
import router from './router/router.js'  
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import Toast from "vue-toastification"
import "vue-toastification/dist/index.css"

const toastOptions = {
  position: "top-right",
  timeout: 3000,
  closeOnClick: true,
  pauseOnFocusLoss: false,
  pauseOnHover: true,
  draggable: true,
}
const app = createApp(App)
app.use(router) 
app.use(createPinia())
app.use(Toast,toastOptions)

app.mount('#app')
