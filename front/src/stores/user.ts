import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const username = ref<string>('')
  const isLoggedIn = ref<boolean>(false)

  function login(name: string) {
    username.value = name
    isLoggedIn.value = true
    // Persist to localStorage
    localStorage.setItem('chat_username', name)
  }

  function logout() {
    username.value = ''
    isLoggedIn.value = false
    localStorage.removeItem('chat_username')
  }

  function loadFromStorage() {
    const stored = localStorage.getItem('chat_username')
    if (stored) {
      username.value = stored
      isLoggedIn.value = true
    }
  }

  return {
    username,
    isLoggedIn,
    login,
    logout,
    loadFromStorage,
  }
})
