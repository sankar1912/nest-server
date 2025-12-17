import { CreateChatMessageDto } from './dto/create-chat-message.dto';
import { UpdateChatMessageDto } from './dto/update-chat-message.dto';
import { ChatMessage } from './entities/chat-message.entity';
import { Repository } from 'typeorm';
export declare class ChatMessagesService {
    private readonly repo;
    constructor(repo: Repository<ChatMessage>);
    create(createChatMessageDto: CreateChatMessageDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateChatMessageDto: UpdateChatMessageDto): string;
    remove(id: number): string;
    saveMessage(data: Partial<ChatMessage>): Promise<ChatMessage>;
    getRoomMessages(roomId: string): Promise<ChatMessage[]>;
}
