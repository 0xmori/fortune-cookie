import { Module } from '@nestjs/common';
import { FortuneController } from './fortune/fortune.controller.js';
import { FortuneService } from './fortune/fortune.service.js';

@Module({
  imports: [],
  controllers: [FortuneController],
  providers: [FortuneService],
})
export class AppModule {}
