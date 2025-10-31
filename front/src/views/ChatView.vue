<template>
  <div class="chat-view">
    <ChatHeader
      :username="userStore.username"
      @logout="handleLogout"
    />

    <MessageList
      :messages="chatStore.sortedMessages"
      :current-username="userStore.username"
      :is-loading="chatStore.isLoading"
      :typing-users="chatStore.typingUsers"
    />

    <MessageInput @send="handleSendMessage" @typing="handleTyping" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useUserStore } from '@/stores/user'
import { useChatStore } from '@/stores/chat'
import { socketService } from '@/services/socket'
import ChatHeader from '@/components/ChatHeader.vue'
import MessageList from '@/components/MessageList.vue'
import MessageInput from '@/components/MessageInput.vue'
import type { Message } from '@/types'

export default defineComponent({
  name: 'ChatView',
  components: {
    ChatHeader,
    MessageList,
    MessageInput,
  },
  emits: ['logout'],
  data() {
    return {
      typingTimeout: null as number | null,
      userStore: useUserStore(),
      chatStore: useChatStore(),
    }
  },
  async mounted() {
    const socket = socketService.connect()

    socket.on('connect', () => {
      console.log('Connected to server')
      socketService.joinRoom(this.userStore.username, this.chatStore.room)
    })

    socket.on('disconnect', () => {
      console.log('Disconnected from server')
    })

    socketService.onMessageReceived((message: Message) => {
      console.log('Received message:', message)
      this.chatStore.addMessage(message)
    })

    socketService.onUserJoined((data) => {
      console.log('User joined:', data.username)
    })

    socketService.onUserLeft((data) => {
      console.log('User left:', data.username)
    })

    socketService.onUserTyping((data) => {
      if (data.username !== this.userStore.username) {
        if (data.isTyping) {
          this.chatStore.addTypingUser(data.username)

          if (this.typingTimeout) clearTimeout(this.typingTimeout)
          this.typingTimeout = window.setTimeout(() => {
            this.chatStore.removeTypingUser(data.username)
          }, 3000)
        } else {
          this.chatStore.removeTypingUser(data.username)
        }
      }
    })

    await this.chatStore.loadRecentMessages()
  },
  unmounted() {
    socketService.offMessageReceived()
    socketService.offUserJoined()
    socketService.offUserLeft()
    socketService.offUserTyping()

    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout)
    }
  },
  methods: {
    handleSendMessage(content: string) {
      this.chatStore.sendMessage(content, this.userStore.username)
    },
    handleTyping(isTyping: boolean) {
      socketService.userTyping(this.userStore.username, this.chatStore.room, isTyping)
    },
    handleLogout() {
      socketService.disconnect()
      this.userStore.logout()
      this.chatStore.clearMessages()
      this.$emit('logout')
    },
  },
})
</script>

<style scoped>
.chat-view {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
  background-color: var(--bg-primary);
}
</style>
