import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate' 

//.從當前目錄向下找
//import router from './routers/index.js' 
//@從src向下找
//import router from '@/routers/index.js'

//.js可省略
//import router from './routers/index' 

//index可省略
import router from './routers' 

//createApp(App).mount('#app')
const app = createApp(App)
app.use(router)

//app.use(createPinia())
const pinia = createPinia()
pinia.use(persist)
app.use(pinia)

//mount放最後
app.mount('#app')