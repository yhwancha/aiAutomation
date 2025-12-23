import { Module } from '@nestjs/common';
import { WordpressService } from './wordpress.service';
import { WordpressController } from './wordpress.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  controllers: [WordpressController],
  providers: [WordpressService],
  exports: [WordpressService]
})
export class WordpressModule { }
