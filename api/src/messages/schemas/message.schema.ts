import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MessageDocument = Message & Document;

@Schema({ timestamps: true })
export class Message {
  @Prop({ required: true, trim: true })
  author: string;

  @Prop({ required: true, trim: true, maxlength: 1000 })
  content: string;

  @Prop({ default: 'general' })
  room: string;

  @Prop({ default: Date.now })
  timestamp: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);

// Add indexes for better query performance
MessageSchema.index({ room: 1, timestamp: -1 });
MessageSchema.index({ timestamp: -1 });
