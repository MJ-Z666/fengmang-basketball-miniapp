import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { CompetitionRegisterService, CompetitionRegistration } from './competition-register.service';

@Controller('competition-register')
export class CompetitionRegisterController {
  constructor(private readonly competitionRegisterService: CompetitionRegisterService) {}

  @Post()
  @HttpCode(200)
  async create(@Body() body: { name: string; phone: string; note?: string }) {
    console.log('比赛报名请求:', body);
    return await this.competitionRegisterService.createRegistration(body);
  }

  @Post('list')
  @HttpCode(200)
  async getList(): Promise<{ code: number; msg: string; data: CompetitionRegistration[] }> {
    return await this.competitionRegisterService.getList();
  }
}