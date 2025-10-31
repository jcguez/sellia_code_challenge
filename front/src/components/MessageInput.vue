<template>
  <div class="message-input-container">
    <form @submit.prevent="handleSend" class="message-form">
      <textarea
        v-model="message"
        ref="textareaRef"
        placeholder="Type a message..."
        maxlength="1000"
        rows="1"
        @keydown.enter.exact.prevent="handleSend"
        @keydown.enter.shift.exact="handleNewLine"
        @input="handleTyping"
        class="message-textarea"
      />

      <button type="submit" :disabled="!canSend" class="send-button">
        <span class="send-icon">{{ canSend ? '→' : '○' }}</span>
      </button>
    </form>

    <div class="input-hint text-small text-muted">
      <span>{{ message.length }}/1000</span>
      <span>Press Enter to send, Shift+Enter for new line</span>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MessageInput',
  emits: ['send', 'typing'],
  data() {
    return {
      message: '',
      typingTimeout: null as number | null,
    }
  },
  computed: {
    canSend(): boolean {
      return this.message.trim().length > 0
    },
  },
  methods: {
    handleSend() {
      if (!this.canSend) return

      this.$emit('send', this.message.trim())
      this.message = ''

      // Reset textarea height
      const el = this.$refs.textareaRef as HTMLTextAreaElement
      if (el) {
        el.style.height = 'auto'
      }

      // Stop typing indicator
      this.$emit('typing', false)
      if (this.typingTimeout) {
        clearTimeout(this.typingTimeout)
        this.typingTimeout = null
      }
    },
    handleNewLine() {
      this.message += '\n'
      this.$nextTick(() => {
        this.adjustTextareaHeight()
      })
    },
    handleTyping() {
      this.adjustTextareaHeight()

      // Emit typing event
      this.$emit('typing', true)

      // Clear existing timeout
      if (this.typingTimeout) {
        clearTimeout(this.typingTimeout)
      }

      // Set new timeout to stop typing indicator
      this.typingTimeout = window.setTimeout(() => {
        this.$emit('typing', false)
      }, 2000)
    },
    adjustTextareaHeight() {
      const el = this.$refs.textareaRef as HTMLTextAreaElement
      if (el) {
        el.style.height = 'auto'
        const newHeight = Math.min(el.scrollHeight, 120)
        el.style.height = `${newHeight}px`
      }
    },
  },
})
</script>

<style scoped>
.message-input-container {
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
  padding: 1rem;
}

.message-form {
  display: flex;
  gap: 0.75rem;
  align-items: flex-end;
}

.message-textarea {
  flex: 1;
  min-height: 44px;
  max-height: 120px;
  resize: none;
  padding: 0.75rem 1rem;
  line-height: 1.5;
  font-family: inherit;
  overflow-y: auto;
}

.send-button {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.send-button:disabled {
  background-color: var(--bg-tertiary);
  color: var(--text-muted);
}

.send-icon {
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1;
}

.input-hint {
  display: flex;
  justify-content: space-between;
  margin-top: 0.5rem;
  padding: 0 0.25rem;
}

@media (max-width: 768px) {
  .input-hint span:last-child {
    display: none;
  }
}
</style>
