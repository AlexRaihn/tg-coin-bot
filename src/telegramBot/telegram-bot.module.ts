import { Module } from '@nestjs/common';
import { TelegmramBotService } from './telegram-bot.service';

@Module({
  imports: [],
  controllers: [],
  providers: [TelegmramBotService],
  exports: [TelegmramBotService]
})
export class TelegmramBotModule {}