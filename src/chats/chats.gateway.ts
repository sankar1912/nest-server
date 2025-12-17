import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  ConnectedSocket,
} from '@nestjs/websockets';
import { ChatsService } from './chats.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { Server, Socket } from 'socket.io';
import { generateRoomId } from './utils/room.utils';
@WebSocketGateway({ cors: { origin: '*' } })
export class ChatsGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly chatsService: ChatsService) {}

  @SubscribeMessage('joinPrivateChat')
  async joinPrivateChat(
    @MessageBody()
    payload: { senderEmail: string; receiverEmail: string },
    @ConnectedSocket() client: Socket,
  ) {
    const roomId = generateRoomId(
      payload.senderEmail,
      payload.receiverEmail,
    );

    client.join(roomId);

    const history = await this.chatsService.findAll(roomId);
    client.emit('chatHistory', history);
  }

  @SubscribeMessage('createChat')
  async create(@MessageBody() createChatDto: CreateChatDto) {
    const message = await this.chatsService.create(createChatDto);

    this.server.to(message.roomId).emit('newMessage', message);
    return message;
  }

  @SubscribeMessage('findAllChats')
  async findAll(
    @MessageBody()
    payload: { senderEmail: string; receiverEmail: string },
  ) {
    const roomId = generateRoomId(
      payload.senderEmail,
      payload.receiverEmail,
    );

    return this.chatsService.findAll(roomId);
  }
}
