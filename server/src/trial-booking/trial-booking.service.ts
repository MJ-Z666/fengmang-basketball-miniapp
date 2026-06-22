import { Injectable } from '@nestjs/common';

export interface TrialBooking {
  id: number;
  name: string;
  age: string;
  height: string;
  phone?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createTime: string;
}

@Injectable()
export class TrialBookingService {
  // 模拟存储（实际应存储到飞书多维表格）
  private bookings: TrialBooking[] = [];

  async createBooking(data: { name: string; age: string; height: string; phone?: string }) {
    const booking: TrialBooking = {
      id: Date.now(),
      name: data.name,
      age: data.age,
      height: data.height,
      phone: data.phone,
      status: 'pending',
      createTime: new Date().toISOString(),
    };

    this.bookings.push(booking);
    console.log('试课预约已创建:', booking);

    // TODO: 同步到飞书多维表格
    // await this.syncToFeishu(booking);

    return {
      code: 200,
      msg: 'success',
      data: {
        id: booking.id,
        status: booking.status,
        message: '预约成功，工作人员将尽快联系您',
      },
    };
  }

  async getList(): Promise<{ code: number; msg: string; data: TrialBooking[] }> {
    return {
      code: 200,
      msg: 'success',
      data: this.bookings,
    };
  }

  // 预留飞书同步方法
  // private async syncToFeishu(booking: TrialBooking) {
  //   // 使用飞书 API 同步数据到多维表格
  // }
}