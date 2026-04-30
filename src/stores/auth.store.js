import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { pb } from '@/lib/pocketbase'
import { useToast } from "vue-toastification"

export const useAuthStore = defineStore('auth', () => {
  const toast = useToast()

  const isLoading = ref(false)
  const error = ref('')
  const user = ref(pb.authStore.model)

  // sync auth state
  pb.authStore.onChange(() => {
    user.value = pb.authStore.model
  })

  // LOGIN
  const login = async (email, password) => {
    isLoading.value = true
    error.value = ''

    try {
      const authData = await pb.collection('users')
        .authWithPassword(email, password)

      user.value = authData.record

      toast.success("Login successfulsada")

      return { success: true, user: authData.record }

    } catch (err) {
      const msg = err?.message || "Invalid email or password"

      error.value = msg
      toast.error(msg)

      return { success: false, error: msg }

    } finally {
      isLoading.value = false
    }
  }

  // LOGOUT
  const logout = () => {
    pb.authStore.clear()
    user.value = null

    toast.info("Logged out")
  }

  const isLoggedIn = computed(() => pb.authStore.isValid)

  const hasPermission = (perm) => {
  if (!Array.isArray(user.value?.permission)) return false

  return user.value.permission.includes(`todo_list:${perm}`)
}


  return {
    isLoading,
    error,
    user,
    login,
    logout,
    hasPermission,
    isLoggedIn
  }
})