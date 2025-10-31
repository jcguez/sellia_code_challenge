import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger, UsePipes, ValidationPipe } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto';

@WebSocketGateway({
  cors: {
    origin: process.env.SOCKET_CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  },
})
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class MessagesGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(MessagesGateway.name);
  private activeUsers: Map<string, string> = new Map();

  constructor(private readonly messagesService: MessagesService) {}

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    const username = this.activeUsers.get(client.id);
    if (username) {
      this.logger.log(`User ${username} disconnected (${client.id})`);
      this.activeUsers.delete(client.id);

      this.server.emit('user:left', {
        username,
        timestamp: new Date(),
      });
    } else {
      this.logger.log(`Client disconnected: ${client.id}`);
    }
  }

  @SubscribeMessage('user:join')
  async handleUserJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { username: string; room?: string },
  ) {
    const room = data.room || 'general';
    this.activeUsers.set(client.id, data.username);

    await client.join(room);

    this.logger.log(`User ${data.username} joined room: ${room} (${client.id})`);

    client.to(room).emit('user:joined', {
      username: data.username,
      timestamp: new Date(),
    });

    return {
      success: true,
      message: `Joined room: ${room}`,
      room,
    };
  }

  @SubscribeMessage('message:send')
  async handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() createMessageDto: CreateMessageDto,
  ) {
    try {
      const room = createMessageDto.room || 'general';

      this.logger.log(
        `Message from ${createMessageDto.author} in room ${room}: ${createMessageDto.content.substring(0, 50)}...`,
      );

      const savedMessage = await this.messagesService.create(createMessageDto);

      this.server.to(room).emit('message:received', {
        _id: savedMessage._id,
        author: savedMessage.author,
        content: savedMessage.content,
        room: savedMessage.room,
        timestamp: savedMessage.timestamp,
      });

      return {
        success: true,
        messageId: savedMessage._id,
      };
    } catch (error) {
      this.logger.error(`Error handling message: ${error.message}`);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  @SubscribeMessage('user:typing')
  handleTyping(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { username: string; room?: string; isTyping: boolean },
  ) {
    const room = data.room || 'general';

    client.to(room).emit('user:typing', {
      username: data.username,
      isTyping: data.isTyping,
    });
  }
}
