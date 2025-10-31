<template>
  <header class="chat-header">
    <div class="header-left">
      <h1 class="chat-title">💬 Chat Room</h1>
    </div>

    <div class="header-right">
      <div class="user-info">
        <span class="user-name">{{ username }}</span>
      </div>
      <button @click="$emit('logout')" class="logout-button secondary">
        Logout
      </button>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ChatHeader',
  props: {
    username: {
      type: String,
      required: true,
    },
  },
  emits: ['logout'],
})
</script>

<style scoped>
.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.chat-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}


.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.user-name {
  font-weight: 500;
  color: var(--text-primary);
  padding: 0.5rem 1rem;
  background-color: var(--bg-tertiary);
  border-radius: var(--radius-sm);
}

.logout-button {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .chat-header {
    padding: 0.875rem 1rem;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .header-left {
    gap: 1rem;
  }

  .chat-title {
    font-size: 1.125rem;
  }

  .user-name {
    font-size: 0.875rem;
    padding: 0.375rem 0.75rem;
  }
}
</style>
