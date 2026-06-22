import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import { TrialBookingModule } from '@/trial-booking/trial-booking.module';
import { CompetitionRegisterModule } from '@/competition-register/competition-register.module';

@Module({
  imports: [TrialBookingModule, CompetitionRegisterModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}