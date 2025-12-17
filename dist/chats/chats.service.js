"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatsService = void 0;
const common_1 = require("@nestjs/common");
const room_utils_1 = require("./utils/room.utils");
const chat_messages_service_1 = require("../chat-messages/chat-messages.service");
let ChatsService = class ChatsService {
    chatMessagesService;
    chats = {};
    constructor(chatMessagesService) {
        this.chatMessagesService = chatMessagesService;
    }
    async create(createChatDto) {
        const { senderEmail, receiverEmail } = createChatDto;
        const roomId = (0, room_utils_1.generateRoomId)(senderEmail, receiverEmail);
        return this.chatMessagesService.saveMessage({
            roomId,
            senderEmail,
            receiverEmail,
            message: createChatDto.message,
        });
    }
    async findAll(roomId) {
        return this.chatMessagesService.getRoomMessages(roomId);
    }
    findOne(id) {
        return null;
    }
    update(id) {
        return null;
    }
    remove(id) {
        return null;
    }
};
exports.ChatsService = ChatsService;
exports.ChatsService = ChatsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [chat_messages_service_1.ChatMessagesService])
], ChatsService);
//# sourceMappingURL=chats.service.js.map