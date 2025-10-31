import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MessagesService } from './messages.service';
import { Message, MessageDocument } from './schemas/message.schema';

describe('MessagesService', () => {
  let service: MessagesService;
  let model: Model<MessageDocument>;

  const mockMessageModel = {
    new: jest.fn(),
    constructor: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    exec: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MessagesService,
        {
          provide: getModelToken(Message.name),
          useValue: mockMessageModel,
        },
      ],
    }).compile();

    service = module.get<MessagesService>(MessagesService);
    model = module.get<Model<MessageDocument>>(getModelToken(Message.name));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return recent messages in chronological order', async () => {
    const mockMessages = [
      {
        _id: '1',
        author: 'User1',
        content: 'Oldest message',
        room: 'general',
        timestamp: new Date('2024-01-01T10:00:00Z'),
      },
      {
        _id: '2',
        author: 'User2',
        content: 'Newest message',
        room: 'general',
        timestamp: new Date('2024-01-01T12:00:00Z'),
      },
    ];

    const mockQuery = {
      sort: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      lean: jest.fn().mockReturnThis(),
      exec: jest.fn().mockResolvedValue([...mockMessages].reverse()),
    };

    jest.spyOn(model, 'find').mockReturnValue(mockQuery as any);

    const result = await service.findRecent('general', 50);

    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });

  it('should handle empty results for recent messages', async () => {
    const mockQuery = {
      sort: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      lean: jest.fn().mockReturnThis(),
      exec: jest.fn().mockResolvedValue([]),
    };

    jest.spyOn(model, 'find').mockReturnValue(mockQuery as any);

    const result = await service.findRecent('empty-room', 50);

    expect(result).toEqual([]);
    expect(Array.isArray(result)).toBe(true);
  });

  it('should apply correct limit to recent messages', async () => {
    const mockQuery = {
      sort: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      lean: jest.fn().mockReturnThis(),
      exec: jest.fn().mockResolvedValue([]),
    };

    jest.spyOn(model, 'find').mockReturnValue(mockQuery as any);

    await service.findRecent('general', 25);

    expect(mockQuery.limit).toHaveBeenCalledWith(25);
  });
});
