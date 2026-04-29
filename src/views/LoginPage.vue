<template>
  <div class="hero min-h-screen bg-base-200">
    <div class="hero-content flex-col">

      <div class="text-center">
        <h1 class="text-4xl font-bold">Login</h1>
        <p class="py-4">Login to your account</p>
      </div>

      <div class="card shrink-0 w-full max-w-sm shadow-2xl bg-base-100 relative">

        <div class="card-body">

          <!-- Loading Overlay -->
          <div
            v-if="auth.isLoading"
            class="absolute inset-0 bg-base-100/70 flex items-center justify-center rounded-lg z-10"
          >
            <span class="loading loading-spinner loading-lg"></span>
          </div>

          <!-- Email -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">Email</span>
            </label>
            <input
              v-model="email"
              type="email"
              placeholder="email@example.com"
              class="input input-bordered"
              :disabled="auth.isLoading"
            />
          </div>

          <!-- Password -->
          <div class="form-control">
            <label class="label">
              <span class="label-text">Password</span>
            </label>
            <input
              v-model="password"
              type="password"
              placeholder="password"
              class="input input-bordered"
              :disabled="auth.isLoading"
              @keyup.enter="handleLogin"
            />
          </div>

          <!-- Error (fallback UI, optional kasi may toast na) -->
          <div v-if="auth.error" class="alert alert-error mt-4 text-white">
            {{ auth.error }}
          </div>

          <!-- Button -->
          <div class="form-control mt-6">
            <button
              @click="handleLogin"
              class="btn btn-primary"
              :disabled="auth.isLoading"
            >
              <span
                v-if="auth.isLoading"
                class="loading loading-spinner loading-sm mr-2"
              ></span>

              {{ auth.isLoading ? 'Logging in...' : 'Login' }}
            </button>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const email = ref('')
const password = ref('')

const router = useRouter()
const auth = useAuthStore()

const handleLogin = async () => {
  if (!email.value || !password.value) {
    auth.error = 'Please fill in all fields'
    return
  }

  const res = await auth.login(email.value, password.value)

  if (res.success) {
    router.push('/todolist')
  }
}

</script>