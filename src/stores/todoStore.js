import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { pb } from '@/lib/pocketbase'
import { useAuthStore } from './auth.store.js'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([])
  const totalCount = computed(() => todos.value.length)
  const auth = useAuthStore()

  async function loadTodos() { 
    try {
      if (!pb.authStore.isValid) {
        console.log('No authenticated user')
        return
      }

      const result = await pb.collection('shared_todo').getList(1, 100, {
        sort: '-created',
      })
      
      todos.value = result.items      

      pb.collection('shared_todo').subscribe('*', (data) => {
        console.log('Real-time event:', data.action, data.record)
        
        switch(data.action) {
          case 'create':
            todos.value = [data.record, ...todos.value]
            break
            
          case 'update':
            const index = todos.value.findIndex(t => t.id === data.record.id)
            if (index !== -1) {
              const updated = [...todos.value]
              updated[index] = data.record
              todos.value = updated
            }
            break
            
          case 'delete':
            todos.value = todos.value.filter(t => t.id !== data.record.id)
            break
        }
      })
      
      console.log('Real-time subscription active')
    } catch (err) {
      console.error('Error loading todos:', err)
    }
  }

  async function addTodo(text) {
    if (!text.trim()) return
    
    // ✅ Tamang paraan - early return kung walang permission
    if (!auth.hasPermission('create')) {
      console.log('No permission to create todo')
      return
    }
    
    try {
      await pb.collection('shared_todo').create({
        text: text.trim(),  
        completed: false,
      })
      console.log('Todo added successfully')
    } catch (err) {
      console.error('Error adding todo:', err)
    }
  }

  async function deleteTodo(id) {
    // ✅ Add permission check for delete
    if (!auth.hasPermission('delete')) {
      console.log('No permission to delete todo')
      return
    }
    
    try {
      await pb.collection('shared_todo').delete(id)
      console.log('Todo deleted successfully')
    } catch (err) {
      console.error('Error deleting todo:', err)
    }
  }

  async function toggleTodo(id) {
    // ✅ Add permission check for update
    if (!auth.hasPermission('update')) {
      console.log('No permission to update todo')
      return
    }
    
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      try {
        await pb.collection('shared_todo').update(id, {
          completed: !todo.completed
        })
        console.log('Todo toggled successfully')
      } catch (err) {
        console.error('Error toggling todo:', err)
      }
    }
  }

  loadTodos()

  return { todos, totalCount, addTodo, deleteTodo, toggleTodo }
})