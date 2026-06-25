import { Injectable, BadRequestException } from '@nestjs/common';
import { getSupabaseClient } from '../storage/database/supabase-client';

export interface CompetitionRegistration {
  id: number;
  name: string;
  phone: string;
  note?: string;
  status: string;
  created_at: string;
}

@Injectable()
export class CompetitionRegisterService {
  async createRegistration(data: { name: string; phone: string; note?: string }) {
    const client = getSupabaseClient();

    // 插入到 Supabase 数据库
    const { data: result, error } = await client
      .from('competition_registrations')
      .insert({
        name: data.name,
        phone: data.phone,
        note: data.note || null,
        status: 'pending',
      })
      .select();

    if (error) {
      console.error('比赛报名插入失败:', error);
      throw new BadRequestException(`报名失败: ${error.message}`);
    }

    console.log('比赛报名已创建:', result);

    return {
      code: 200,
      msg: 'success',
      data: {
        id: result?.[0]?.id,
        status: result?.[0]?.status,
        message: '报名成功，请等待工作人员确认',
      },
    };
  }

  async getList(): Promise<{ code: number; msg: string; data: CompetitionRegistration[] }> {
    const client = getSupabaseClient();

    const { data, error } = await client
      .from('competition_registrations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('查询比赛报名列表失败:', error);
      throw new BadRequestException(`查询失败: ${error.message}`);
    }

    return {
      code: 200,
      msg: 'success',
      data: data as CompetitionRegistration[],
    };
  }
}