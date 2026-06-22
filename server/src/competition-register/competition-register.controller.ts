import { Controller, Post, Body, HttpCode, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CompetitionRegisterService, CompetitionRegistration } from './competition-register.service';

// 自定义文件类型，避免 Express.Multer.File 类型问题
interface UploadedFileType {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  buffer?: Buffer;
  path?: string;
}

@Controller('competition-register')
export class CompetitionRegisterController {
  constructor(private readonly competitionRegisterService: CompetitionRegisterService) {}

  @Post()
  @HttpCode(200)
  async create(@Body() body: { name: string; phone: string; project: string; note?: string }) {
    console.log('比赛报名请求:', body);
    return await this.competitionRegisterService.createRegistration(body);
  }

  @Post('list')
  @HttpCode(200)
  async getList(): Promise<{ code: number; msg: string; data: CompetitionRegistration[] }> {
    return await this.competitionRegisterService.getList();
  }

  @Post('upload-payment-proof')
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('file'))
  async uploadPaymentProof(@UploadedFile() file: UploadedFileType) {
    console.log('付款截图上传:', file?.originalname);
    return await this.competitionRegisterService.uploadPaymentProof(file);
  }
}