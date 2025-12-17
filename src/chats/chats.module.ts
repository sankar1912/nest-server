import { Module } from '@nestjs/common';
import { ChatsGateway } from './chats.gateway';
import { ChatsService } from './chats.service';
import { ChatMessagesModule } from '../chat-messages/chat-messages.module';

@Module({
  imports: [
    ChatMessagesModule, 
  ],
  providers: [ChatsGateway, ChatsService],
})
export class ChatsModule {}
