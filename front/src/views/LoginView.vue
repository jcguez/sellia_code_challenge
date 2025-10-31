<template>
  <div class="login-container">
    <div class="login-card fade-in">
      <div class="login-header">
        <h1>💬</h1>
        <h2>Welcome to Sellia chat</h2>
        <p class="text-muted">Enter your name to start chatting</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <input
            v-model="username"
            type="text"
            placeholder="Your name..."
            maxlength="50"
            required
            autofocus
            class="username-input"
          />
          <p v-if="error" class="error-message">{{ error }}</p>
        </div>

        <button type="submit" :disabled="!username.trim()" class="login-button">
          Start Chatting
        </button>
      </form>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useUserStore } from '@/stores/user'

export default defineComponent({
  name: 'LoginView',
  emits: ['login'],
  data() {
    return {
      username: '',
      error: '',
    }
  },
  methods: {
    handleLogin() {
      const trimmedUsername = this.username.trim()

      if (!trimmedUsername) {
        this.error = 'Please enter a valid name'
        return
      }

      if (trimmedUsername.length < 2) {
        this.error = 'Name must be at least 2 characters'
        return
      }

      if (trimmedUsername.length > 50) {
        this.error = 'Name must be less than 50 characters'
        return
      }

      this.error = ''
      const userStore = useUserStore()
      userStore.login(trimmedUsername)
      this.$emit('login')
    },
  },
})
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 1rem;
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
}

.login-card {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 3rem 2rem;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 20px 60px var(--shadow);
  border: 1px solid var(--border-color);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-header h1 {
  font-size: 4rem;
  margin-bottom: 0.5rem;
}

.login-header h2 {
  font-size: 1.75rem;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.login-header p {
  font-size: 0.95rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.username-input {
  width: 100%;
  padding: 1rem;
  font-size: 1rem;
  text-align: center;
}

.error-message {
  color: var(--error);
  font-size: 0.875rem;
  text-align: center;
  margin: 0;
}

.login-button {
  width: 100%;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
}

.hint {
  text-align: center;
  margin-top: 1.5rem;
}

@media (max-width: 480px) {
  .login-card {
    padding: 2rem 1.5rem;
  }

  .login-header h1 {
    font-size: 3rem;
  }

  .login-header h2 {
    font-size: 1.5rem;
  }
}
</style>
