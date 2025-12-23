import { Module } from '@nestjs/common';
import { TechcrunchService } from './techcrunch.service';
import { TechcrunchController } from './techcrunch.controller';
import { WordpressModule } from '../wordpress/wordpress.module';

@Module({
  imports: [WordpressModule],
  controllers: [TechcrunchController],
  providers: [TechcrunchService],
})
export class TechcrunchModule {}

