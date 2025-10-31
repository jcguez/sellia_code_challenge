import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateMessageDto {
  @IsNotEmpty({ message: 'Author is required' })
  @IsString()
  @MinLength(1, { message: 'Author must have at least 1 character' })
  @MaxLength(50, { message: 'Author must not exceed 50 characters' })
  author: string;

  @IsNotEmpty({ message: 'Content is required' })
  @IsString()
  @MinLength(1, { message: 'Message cannot be empty' })
  @MaxLength(1000, { message: 'Message must not exceed 1000 characters' })
  content: string;

  @IsString()
  room?: string;
}
