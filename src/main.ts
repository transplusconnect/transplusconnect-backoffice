import './assets/index.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import axios from "axios";
import {useRouter} from "vue-router";

const app = createApp(App)

app.use(createPinia())
app.use(router)
document.title='TransplusConnect'

app.config.globalProperties.$axios=axios;
axios.defaults.baseURL='https://api.transplusconnect.fr/api/';
//axios.defaults.baseURL='http://127.0.0.1:8000/api/';
axios.interceptors.request.use((config)=>{
  //Set authentication token value for all axios requests
  const token = localStorage.getItem('token');
  if(token){
    config.headers.Authorization=`Bearer ${token}`
  }
  return config;
})


//Intercept requests and redirect to log in page when the user is not authenticated
axios.interceptors.response.use(
  (response)=>response,
  async (error)=>{
    const {response}= error
    if(response && response.status===401){
      const router = useRouter();
      await router.push('/login');
    }
    return Promise.reject(error);
  }
)

app.mount('#app')
