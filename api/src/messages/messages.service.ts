import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Message, MessageDocument } from './schemas/message.schema';
import { CreateMessageDto } from './dto';

@Injectable()
export class MessagesService {
  private readonly logger = new Logger(MessagesService.name);

  constructor(
    @InjectModel(Message.name) private messageModel: Model<MessageDocument>,
  ) {}

  async create(createMessageDto: CreateMessageDto): Promise<MessageDocument> {
    try {
      const message = new this.messageModel({
        ...createMessageDto,
        room: createMessageDto.room || 'general',
        timestamp: new Date(),
      });

      const savedMessage = await message.save();
      this.logger.log(`Message created: ${savedMessage._id}`);
      return savedMessage;
    } catch (error) {
      this.logger.error(`Error creating message: ${error.message}`);
      throw error;
    }
  }

  async findRecent(room: string = 'general', limit: number = 50): Promise<Message[]> {
    try {
      const messages = await this.messageModel
        .find({ room })
        .sort({ timestamp: -1 })
        .limit(limit)
        .lean()
        .exec();

      return messages.reverse();
    } catch (error) {
      this.logger.error(`Error fetching recent messages: ${error.message}`);
      throw error;
    }
  }

}
