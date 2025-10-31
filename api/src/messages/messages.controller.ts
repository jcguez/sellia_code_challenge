import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  HttpCode,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto';

@Controller('messages')
export class MessagesController {
  private readonly logger = new Logger(MessagesController.name);

  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createMessageDto: CreateMessageDto) {
    this.logger.log(
      `Creating message from ${createMessageDto.author} in room ${createMessageDto.room || 'general'}`,
    );
    return await this.messagesService.create(createMessageDto);
  }

  @Get('recent')
  @HttpCode(HttpStatus.OK)
  async findRecent(
    @Query('room') room?: string,
    @Query('limit') limit?: number,
  ) {
    this.logger.log(`Fetching recent messages from room: ${room || 'general'}`);
    return await this.messagesService.findRecent(room, limit);
  }

}
