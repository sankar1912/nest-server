import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm';

@Entity('chat_messages')
@Index(['roomId'])
export class ChatMessage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  roomId: string;

  @Column()
  senderEmail: string;

  @Column()
  receiverEmail: string;

  @Column('text')
  message: string;

  @CreateDateColumn()
  createdAt: Date;
}
