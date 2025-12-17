import { ChatsService } from './chats.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { Server, Socket } from 'socket.io';
export declare class ChatsGateway {
    private readonly chatsService;
    server: Server;
    constructor(chatsService: ChatsService);
    joinPrivateChat(payload: {
        senderEmail: string;
        receiverEmail: string;
    }, client: Socket): Promise<void>;
    create(createChatDto: CreateChatDto): Promise<import("../chat-messages/entities/chat-message.entity").ChatMessage>;
    findAll(payload: {
        senderEmail: string;
        receiverEmail: string;
    }): Promise<import("../chat-messages/entities/chat-message.entity").ChatMessage[]>;
}
