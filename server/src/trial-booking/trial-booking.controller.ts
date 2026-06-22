import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { TrialBookingService, TrialBooking } from './trial-booking.service';

@Controller('trial-booking')
export class TrialBookingController {
  constructor(private readonly trialBookingService: TrialBookingService) {}

  @Post()
  @HttpCode(200)
  async create(@Body() body: { name: string; age: string; height: string; phone?: string }) {
    console.log('试课预约请求:', body);
    return await this.trialBookingService.createBooking(body);
  }

  @Post('list')
  @HttpCode(200)
  async getList(): Promise<{ code: number; msg: string; data: TrialBooking[] }> {
    return await this.trialBookingService.getList();
  }
}