import { Module } from '@nestjs/common';
import { CompetitionRegisterController } from './competition-register.controller';
import { CompetitionRegisterService } from './competition-register.service';

@Module({
  controllers: [CompetitionRegisterController],
  providers: [CompetitionRegisterService],
  exports: [CompetitionRegisterService],
})
export class CompetitionRegisterModule {}