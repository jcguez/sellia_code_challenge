import { io, Socket } from 'socket.io-client'
import type { Message, CreateMessageDto } from '@/types'

class SocketService {
  private socket: Socket | null = null
  private url: string

  constructor() {
    this.url = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000'
  }

  connect(): Socket {
    if (!this.socket) {
      this.socket = io(this.url, {
        transports: ['websocket', 'polling'],
        autoConnect: true,
      })
    }
    return this.socket
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  joinRoom(username: string, room: string = 'general'): void {
    this.socket?.emit('user:join', { username, room })
  }

  sendMessage(message: CreateMessageDto): void {
    this.socket?.emit('message:send', message)
  }

  userTyping(username: string, room: string, isTyping: boolean): void {
    this.socket?.emit('user:typing', { username, room, isTyping })
  }

  onMessageReceived(callback: (message: Message) => void): void {
    this.socket?.on('message:received', callback)
  }

  onUserJoined(callback: (data: { username: string; timestamp: Date }) => void): void {
    this.socket?.on('user:joined', callback)
  }

  onUserLeft(callback: (data: { username: string; timestamp: Date }) => void): void {
    this.socket?.on('user:left', callback)
  }

  onUserTyping(callback: (data: { username: string; isTyping: boolean }) => void): void {
    this.socket?.on('user:typing', callback)
  }

  offMessageReceived(): void {
    this.socket?.off('message:received')
  }

  offUserJoined(): void {
    this.socket?.off('user:joined')
  }

  offUserLeft(): void {
    this.socket?.off('user:left')
  }

  offUserTyping(): void {
    this.socket?.off('user:typing')
  }
}

export const socketService = new SocketService()
