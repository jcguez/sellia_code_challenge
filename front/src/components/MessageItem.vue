<template>
  <div :class="['message-item', { 'message-own': isOwnMessage }]" class="slide-in">
    <div class="message-bubble">
      <div class="message-header">
        <span class="message-author">{{ message.author }}</span>
        <span class="message-time">{{ formattedTime }}</span>
      </div>
      <p class="message-content">{{ sanitizedContent }}</p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Message } from '@/types'
import { sanitizeMessage } from '@/utils/sanitize'

export default defineComponent({
  name: 'MessageItem',
  props: {
    message: {
      type: Object as PropType<Message>,
      required: true,
    },
    currentUsername: {
      type: String,
      required: true,
    },
  },
  computed: {
    isOwnMessage(): boolean {
      return this.message.author === this.currentUsername
    },
    sanitizedContent(): string {
      return sanitizeMessage(this.message.content)
    },
    formattedTime(): string {
      const date = new Date(this.message.timestamp)
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    },
  },
})
</script>

<style scoped>
.message-item {
  display: flex;
  margin-bottom: 1rem;
  padding: 0 1rem;
}

.message-item.message-own {
  justify-content: flex-end;
}

.message-bubble {
  max-width: 70%;
  min-width: 120px;
  padding: 0.875rem 1.125rem;
  border-radius: var(--radius-md);
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.message-own .message-bubble {
  background: linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-hover) 100%);
  border-color: transparent;
  color: white;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.375rem;
  gap: 1rem;
}

.message-author {
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.message-own .message-author {
  color: rgba(255, 255, 255, 0.9);
}

.message-time {
  font-size: 0.75rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.message-own .message-time {
  color: rgba(255, 255, 255, 0.7);
}

.message-content {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--text-primary);
  white-space: pre-wrap;
}

.message-own .message-content {
  color: white;
}

@media (max-width: 768px) {
  .message-bubble {
    max-width: 85%;
  }
}
</style>
