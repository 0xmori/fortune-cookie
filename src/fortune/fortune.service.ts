import { Injectable } from '@nestjs/common';
import { FORTUNES } from './fortunes.data.js';

@Injectable()
export class FortuneService {
    getRandom(){
        const index = Math.floor(Math.random() * FORTUNES.length);
        return {id: index + 1, fortune: FORTUNES[index]};
    }
    getAll() {
    return {total: FORTUNES.length, fortunes: FORTUNES.map((fortune, i) => ({ id: i + 1, fortune })),};
    }

}
