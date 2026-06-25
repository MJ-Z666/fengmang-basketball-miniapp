import { Injectable, BadRequestException } from '@nestjs/common';
import { getSupabaseClient } from '../storage/database/supabase-client';

export interface TrialBooking {
  id: number;
  name: string;
  age: string;
  height: string;
  phone?: string;
  status: string;
  created_at: string;
}

@Injectable()
export class TrialBookingService {
  async createBooking(data: { name: string; age: string; height: string; phone?: string }) {
    const client = getSupabaseClient();

    // 插入到 Supabase 数据库
    const { data: result, error } = await client
      .from('trial_bookings')
      .insert({
        name: data.name,
        age: data.age,
        height: data.height,
        phone: data.phone || null,
        status: 'pending',
      })
      .select();

    if (error) {
      console.error('试训预约插入失败:', error);
      throw new BadRequestException(`预约失败: ${error.message}`);
    }

    console.log('试训预约已创建:', result);

    return {
      code: 200,
      msg: 'success',
      data: {
        id: result?.[0]?.id,
        status: result?.[0]?.status,
        message: '预约成功，工作人员将尽快联系您',
      },
    };
  }

  async getList(): Promise<{ code: number; msg: string; data: TrialBooking[] }> {
    const client = getSupabaseClient();

    const { data, error } = await client
      .from('trial_bookings')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('查询试训预约列表失败:', error);
      throw new BadRequestException(`查询失败: ${error.message}`);
    }

    return {
      code: 200,
      msg: 'success',
      data: data as TrialBooking[],
    };
  }
}