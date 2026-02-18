import { Module } from '@nestjs/common';
import { CoinRankingService } from './coin-ranking.service';

@Module({
  imports: [],
  controllers: [],
  providers: [CoinRankingService],
  exports: [CoinRankingService]
})
export class CoinRankingModule {}