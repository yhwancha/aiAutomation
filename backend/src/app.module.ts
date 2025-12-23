import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WordpressModule } from './wordpress/wordpress.module';
import configuration from './config/configuration';
import { validationSchema } from './config/validation';
import { TechcrunchModule } from './techcrunch/techcrunch.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema,
    }),
    TechcrunchModule,
    WordpressModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
