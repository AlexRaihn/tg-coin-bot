import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { CoinRankingModule } from './coinRanking/coin-ranking.nodule';
import { TelegmramBotModule } from './telegramBot/telegram-bot.module';

@Module({
  imports: [ConfigModule.forRoot(), CoinRankingModule, TelegmramBotModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}