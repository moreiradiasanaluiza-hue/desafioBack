import { Module } from '@nestjs/common';
import { PlayersModule } from './players/players.module.js';

@Module({
  imports: [PlayersModule],
})
export class AppModule {}