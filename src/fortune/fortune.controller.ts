import { Controller, Get } from '@nestjs/common';
import { FortuneService } from './fortune.service.js';


@Controller('fortune')
export class FortuneController {
    constructor(private readonly fortuneService: FortuneService) { }
    @Get()
    getFortune() {
        return this.fortuneService.getRandom();
    }

    @Get('all')
    getAll() {
        return this.fortuneService.getAll();
    }
}
