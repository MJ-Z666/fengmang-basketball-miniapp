import { Injectable, BadRequestException } from '@nestjs/common';

export interface CompetitionRegistration {
  id: number;
  name: string;
  phone: string;
  project: string;
  note?: string;
  paymentProof?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createTime: string;
}

// 自定义文件类型
interface UploadedFileType {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  buffer?: Buffer;
  path?: string;
}

@Injectable()
export class CompetitionRegisterService {
  // 模拟存储（实际应存储到飞书多维表格）
  private registrations: CompetitionRegistration[] = [];

  async createRegistration(data: { name: string; phone: string; project: string; note?: string }) {
    const registration: CompetitionRegistration = {
      id: Date.now(),
      name: data.name,
      phone: data.phone,
      project: data.project,
      note: data.note,
      status: 'pending',
      createTime: new Date().toISOString(),
    };

    this.registrations.push(registration);
    console.log('比赛报名已创建:', registration);

    // TODO: 同步到飞书多维表格
    // await this.syncToFeishu(registration);

    return {
      code: 200,
      msg: 'success',
      data: {
        id: registration.id,
        status: registration.status,
        message: '报名成功，请等待工作人员确认',
      },
    };
  }

  async getList(): Promise<{ code: number; msg: string; data: CompetitionRegistration[] }> {
    return {
      code: 200,
      msg: 'success',
      data: this.registrations,
    };
  }

  async uploadPaymentProof(file: UploadedFileType) {
    if (!file) {
      throw new BadRequestException('未提供文件');
    }

    console.log('付款截图已上传:', file.originalname, file.size);

    // TODO: 上传到对象存储并保存 URL
    // const imageUrl = await this.storageService.upload(file);

    return {
      code: 200,
      msg: 'success',
      data: {
        filename: file.originalname,
        size: file.size,
        message: '付款截图已上传',
      },
    };
  }

  // 预留飞书同步方法
  // private async syncToFeishu(registration: CompetitionRegistration) {
  //   // 使用飞书 API 同步数据到多维表格
  // }
}