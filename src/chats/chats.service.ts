import { Injectable } from '@nestjs/common';
import { CreateChatDto } from './dto/create-chat.dto';
import { generateRoomId } from './utils/room.utils';
import { ChatMessagesService } from 'src/chat-messages/chat-messages.service';

@Injectable()
export class ChatsService {
  public chats: Record<string, any[]> = {};
  constructor(
    private readonly chatMessagesService: ChatMessagesService,
  ) {}
  async create(createChatDto: CreateChatDto) {
    const { senderEmail, receiverEmail } = createChatDto;

    const roomId = generateRoomId(senderEmail, receiverEmail);

    return this.chatMessagesService.saveMessage({
      roomId,
      senderEmail,
      receiverEmail,
      message: createChatDto.message,
    });
  }

  async findAll(roomId: string) {
    return this.chatMessagesService.getRoomMessages(roomId);
  }

  findOne(id: number) {
    return null;
  }

  update(id: number) {
    return null;
  }

  remove(id: number) {
    return null;
  }
}
