<template>
  <div class="container mx-auto p-8">
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h1 class="text-3xl font-bold text-center">Todo List</h1>
        
        <!-- Add Todo -->
        <div class="flex gap-2 mt-4">
          <input 
            v-model="newTodo"
            type="text" 
            placeholder="Add a new task..."
            class="input input-bordered flex-1"
            @keyup.enter="addTodo"
          />
          <button @click="addTodo" class="btn btn-primary">
            Add
          </button>
        </div>
        
        <!-- Todo List -->
        <div class="mt-6">
          <div v-if="totalCount === 0" class="text-center text-gray-500">
            No tasks yet. Add one above!
          </div>
          
          <div 
            v-for="todo in todos" 
            :key="todo.id" 
            class="flex items-center gap-2 p-3 border-b"
          >
            <input 
              type="checkbox" 
              :checked="todo.completed"
              @change="() => toggleTodo(todo.id)"
              class="checkbox checkbox-primary"
            />
            
            <span :class="{ 'line-through text-gray-400': todo.completed }" class="flex-1">
              {{ todo.text }}
            </span>
            
            <button @click="() => deleteTodo(todo.id)" class="btn btn-sm btn-error">
              Delete
            </button>
          </div>
        </div>
        
        <!-- Stats -->
        <div class="mt-4 text-sm text-gray-500">
          Total: {{ totalCount }}
        </div>
        
        <div class="mt-4">
          <button @click="goToLogin" class="btn btn-outline btn-sm">
            Back to Login
          </button>
          <button @click="goToCalendar" class="btn btn-outline btn-sm ml-1">
            Go to Calendar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTodoStore } from '@/stores/todoStore'
import { storeToRefs } from 'pinia'

const newTodo = ref('')
const router = useRouter()
const todoStore = useTodoStore()


const { todos, totalCount } = storeToRefs(todoStore)

const { addTodo: addTodoAction, deleteTodo: deleteTodoAction, toggleTodo: toggleTodoAction } = todoStore

const addTodo = () => {
  if (newTodo.value.trim()) {
    addTodoAction(newTodo.value)
    newTodo.value = ''
  }
}

const deleteTodo = (id) => {
  deleteTodoAction(id)
}

const toggleTodo = (id) => {
  toggleTodoAction(id)
}

const goToLogin = () => {
  router.push('/login')
}
const goToCalendar = () => {
  router.push('/calendar')
}
</script>