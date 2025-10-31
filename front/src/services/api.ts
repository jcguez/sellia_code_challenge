import type { Message } from '@/types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export const api = {
  async getRecentMessages(room: string = 'general', limit: number = 50): Promise<Message[]> {
    const response = await fetch(`${API_URL}/messages/recent?room=${room}&limit=${limit}`)
    if (!response.ok) {
      throw new Error('Failed to fetch recent messages')
    }
    return response.json()
  },
}
