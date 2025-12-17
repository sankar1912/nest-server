export class CreateChatDto {
    senderEmail: string;
  receiverEmail: string;
  message: string;
  roomId?: string;
}
