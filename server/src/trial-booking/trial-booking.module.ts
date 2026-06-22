import { Module } from '@nestjs/common';
import { TrialBookingController } from './trial-booking.controller';
import { TrialBookingService } from './trial-booking.service';

@Module({
  controllers: [TrialBookingController],
  providers: [TrialBookingService],
  exports: [TrialBookingService],
})
export class TrialBookingModule {}