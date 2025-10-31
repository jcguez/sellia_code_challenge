<template>
  <div id="app">
    <LoginView v-if="!showChat" @login="handleLogin" />
    <ChatView v-else @logout="handleLogout" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useUserStore } from './stores/user'
import LoginView from './views/LoginView.vue'
import ChatView from './views/ChatView.vue'

export default defineComponent({
  name: 'App',
  components: {
    LoginView,
    ChatView,
  },
  data() {
    return {
      showChat: false,
    }
  },
  mounted() {
    const userStore = useUserStore()
    userStore.loadFromStorage()
    this.showChat = userStore.isLoggedIn
  },
  methods: {
    handleLogin() {
      this.showChat = true
    },
    handleLogout() {
      this.showChat = false
    },
  },
})
</script>

<style scoped>
#app {
  width: 100%;
  height: 100vh;
}
</style>
