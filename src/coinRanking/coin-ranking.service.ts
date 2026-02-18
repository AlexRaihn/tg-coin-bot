import { Injectable } from '@nestjs/common';
import axios from "axios"

@Injectable()
export class CoinRankingService {
    url = process.env.NEST_COIN_RANKING_API || ''
    userToken = process.env.NEST_COINT_RANKING_TOKEN || ''

    httpClient = axios.create({baseURL: this.url, headers: {
        "x-access-token": this.userToken
    }})

    async getBitCointPrice(): Promise<number | null> {
            if(this.url === '' || this.userToken === '') {
                console.log('CoinRankingApi: Нет данных для выполнения запроса.')
                return null
            }
            try {
                const res = await this.httpClient.get('/coin/Qwsogvtv82FCd/price')
                console.log('CoinRankingApi: Запрос выполнен успешно!:', res.data)
                                
                return res.data.data.price
            } catch(err) {
                console.log('CoinRankingApi: Ошибка в запросе:', err)
                return err
            } finally {
                console.log('CoinRankingApi: Запрос завершён.')
            }
        }
}