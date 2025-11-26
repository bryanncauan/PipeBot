import { Module } from '@nestjs/common';
import { BotService } from './bot.service';
import { GeminiService } from '../gemini/gemini.service';

@Module({
  providers: [BotService, GeminiService],
  exports: [BotService],
})
export class BotModule {}
