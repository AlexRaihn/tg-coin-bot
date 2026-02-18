import { Injectable } from '@nestjs/common';
import TelegramBot from "node-telegram-bot-api";

@Injectable()
export class TelegmramBotService {
    token = process.env.NEST_TG_TOKEN || '';
    chatId = process.env.NEST_TG_MY_CHAT_ID || ''

    bot = new TelegramBot(this.token, {polling: false});

    sendPriceMessage(price: number) {
        this.bot.sendMessage(this.chatId, `Цена BTC: ${price}`)
    }
}