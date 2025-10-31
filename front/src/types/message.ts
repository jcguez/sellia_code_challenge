export interface Message {
  _id?: string
  author: string
  content: string
  room: string
  timestamp: Date | string
}

export interface CreateMessageDto {
  author: string
  content: string
  room?: string
}
