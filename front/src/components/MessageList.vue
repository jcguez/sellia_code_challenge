<template>
  <div class="message-list-container">
    <div v-if="isLoading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>Loading messages...</p>
    </div>

    <div v-else-if="messages.length === 0" class="empty-state">
      <p class="empty-icon">💬</p>
      <p>No messages yet</p>
      <p class="text-small text-muted">Be the first to start the conversation!</p>
    </div>

    <div v-else ref="messageListRef" class="message-list">
      <MessageItem
        v-for="(message, index) in messages"
        :key="message._id || `${message.author}-${index}`"
        :message="message"
        :current-username="currentUsername"
      />

      <!-- Typing indicator -->
      <div v-if="typingUsers.length > 0" class="typing-indicator">
        <div class="typing-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span class="typing-text">
          {{ typingText }}
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Message } from '@/types'
import MessageItem from './MessageItem.vue'

export default defineComponent({
  name: 'MessageList',
  components: {
    MessageItem,
  },
  props: {
    messages: {
      type: Array as PropType<Message[]>,
      required: true,
    },
    currentUsername: {
      type: String,
      required: true,
    },
    isLoading: {
      type: Boolean,
      required: true,
    },
    typingUsers: {
      type: Array as PropType<string[]>,
      required: true,
    },
  },
  computed: {
    typingText(): string {
      const users = this.typingUsers
      if (users.length === 0) return ''
      if (users.length === 1) return `${users[0]} is typing...`
      if (users.length === 2) return `${users[0]} and ${users[1]} are typing...`
      return `${users.length} people are typing...`
    },
  },
  watch: {
    'messages.length'() {
      this.scrollToBottom()
    },
    'typingUsers.length'() {
      this.scrollToBottom()
    },
    messages: {
      handler() {
        if (this.messages.length > 0) {
          this.scrollToBottom()
        }
      },
      immediate: true,
    },
  },
  methods: {
    scrollToBottom() {
      this.$nextTick(() => {
        const el = this.$refs.messageListRef as HTMLElement
        if (el) {
          el.scrollTop = el.scrollHeight
        }
      })
    },
  },
})
</script>

<style scoped>
.message-list-container {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-primary);
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 0;
  display: flex;
  flex-direction: column;
}

.loading-state,
.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  padding: 2rem;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--bg-tertiary);
  border-top-color: var(--accent-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.typing-indicator {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0 1rem;
  margin-top: 0.5rem;
  color: var(--text-muted);
  font-size: 0.875rem;
}

.typing-dots {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0.5rem 0.75rem;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-md);
}

.typing-dots span {
  width: 6px;
  height: 6px;
  background-color: var(--text-muted);
  border-radius: 50%;
  animation: typing 1.4s infinite;
}

.typing-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.5;
  }
  30% {
    transform: translateY(-8px);
    opacity: 1;
  }
}

.typing-text {
  font-style: italic;
}
</style>
