import { Controller, Get, OnModuleInit } from '@nestjs/common';
import { AppService } from './app.service';

import { TelegmramBotService } from './telegramBot/telegram-bot.service';
import { CoinRankingService } from './coinRanking/coin-ranking.service';

@Controller()
export class AppController implements OnModuleInit {
  constructor(private readonly appService: AppService, private botService: TelegmramBotService, private coinService: CoinRankingService) {}

  @Get('coin_price')
  async getBTCPrice() {
    const result = await this.coinService.getBitCointPrice()
    if(result !== null) {
      this.botService.sendPriceMessage(result)
      return result
    } else
        return 'Значение не корректно.'
  }

  onModuleInit() {
    const delay = process.env.NEST_TG_DELAY_MESSAGE
    if(!delay)
      return console.log('НЕ УДАЛОСЬ НАЙТИ ПРОМЕЖУТОК NEST_TG_DELAY_MESSAGE')
    const interval = setInterval(() => this.getBTCPrice(), Number(delay))
  }
}
