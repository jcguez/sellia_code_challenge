import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Message, CreateMessageDto } from '@/types'
import { socketService } from '@/services/socket'
import { api } from '@/services/api'

export const useChatStore = defineStore('chat', () => {
  const messages = ref<Message[]>([])
  const room = ref<string>('general')
  const isLoading = ref<boolean>(false)
  const typingUsers = ref<Set<string>>(new Set())

  const sortedMessages = computed(() => {
    return [...messages.value].sort((a, b) => {
      const dateA = new Date(a.timestamp).getTime()
      const dateB = new Date(b.timestamp).getTime()
      return dateA - dateB
    })
  })

  async function loadRecentMessages() {
    isLoading.value = true
    try {
      const recentMessages = await api.getRecentMessages(room.value, 50)
      messages.value = recentMessages
    } catch (error) {
      console.error('Failed to load recent messages:', error)
    } finally {
      isLoading.value = false
    }
  }

  function addMessage(message: Message) {
    // Check if message already exists (avoid duplicates)
    const exists = messages.value.some((m) => m._id === message._id)
    if (!exists) {
      messages.value.push(message)
    }
  }

  function sendMessage(content: string, author: string) {
    if (!content.trim() || !author) return

    const messageDto: CreateMessageDto = {
      author,
      content: content.trim(),
      room: room.value,
    }

    socketService.sendMessage(messageDto)
  }

  function setRoom(newRoom: string) {
    room.value = newRoom
  }

  function addTypingUser(username: string) {
    typingUsers.value.add(username)
  }

  function removeTypingUser(username: string) {
    typingUsers.value.delete(username)
  }

  function clearMessages() {
    messages.value = []
  }

  const typingUsersArray = computed(() => Array.from(typingUsers.value))

  return {
    messages,
    sortedMessages,
    room,
    isLoading,
    typingUsers: typingUsersArray,
    loadRecentMessages,
    addMessage,
    sendMessage,
    setRoom,
    addTypingUser,
    removeTypingUser,
    clearMessages,
  }
})
