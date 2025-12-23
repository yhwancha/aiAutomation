import { Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { TechcrunchService } from './techcrunch.service';

@Controller('techcrunch')
export class TechcrunchController {
  constructor(private readonly techcrunchService: TechcrunchService) {}

  @Post('publish-ai')
  @HttpCode(HttpStatus.CREATED)
  async publishAi() {
    return this.techcrunchService.publishFromFeed();
  }
}

