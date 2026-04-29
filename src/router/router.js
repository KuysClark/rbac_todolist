import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../views/LoginPage.vue'
import TodoList from '../views/TodoList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  //mga registered na router 
  routes: [
     {
      path: '/',
      name: 'home',
      component: LoginPage  
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage
    }
    ,
    {
      path: '/todolist',
      name: 'todolist',
      component: TodoList
    }
  ]
})

export default router