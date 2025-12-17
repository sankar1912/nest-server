import { CreateChatDto } from './dto/create-chat.dto';
import { ChatMessagesService } from 'src/chat-messages/chat-messages.service';
export declare class ChatsService {
    private readonly chatMessagesService;
    chats: Record<string, any[]>;
    constructor(chatMessagesService: ChatMessagesService);
    create(createChatDto: CreateChatDto): Promise<import("../chat-messages/entities/chat-message.entity").ChatMessage>;
    findAll(roomId: string): Promise<import("../chat-messages/entities/chat-message.entity").ChatMessage[]>;
    findOne(id: number): null;
    update(id: number): null;
    remove(id: number): null;
}
