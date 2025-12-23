import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { WordpressService } from './wordpress.service';
import { WordPressPost } from './types';

@Controller('wordpress')
export class WordpressController {
  constructor(private readonly wordpressService: WordpressService) {}

  /**
   * 새 포스트 생성
   * POST /wordpress/posts
   */
  @Post('posts')
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() body: any): Promise<WordPressPost> {
    return this.wordpressService.create(body);
  }
}
