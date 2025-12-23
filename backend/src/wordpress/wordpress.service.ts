import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { WordPressPost } from './types';

@Injectable()
export class WordpressService {
  private readonly logger = new Logger(WordpressService.name);
  private readonly baseUrl: string;
  private readonly username: string;
  private readonly appPassword: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.get<string>('wordpress.baseUrl', '');
    this.username = this.configService.get<string>('wordpress.username', '');
    this.appPassword = this.configService.get<string>(
      'wordpress.appPassword',
      '',
    );
  }

  private get apiUrl(): string {
    return `${this.baseUrl}/wp-json/wp/v2`;
  }

  private get authHeaders() {
    const token = Buffer.from(`${this.username}:${this.appPassword}`).toString(
      'base64',
    );
    return {
      Authorization: `Basic ${token}`,
      'Content-Type': 'application/json',
    };
  }

  private handleError(error: any, operation: string): never {
    this.logger.error(`WordPress API Error [${operation}]:`, error.message);

    if (error.response) {
      const status = error.response.status;
      const message =
        error.response.data?.message || error.response.statusText;

      throw new HttpException(
        {
          statusCode: status,
          message: `WordPress API Error: ${message}`,
          operation,
        },
        status,
      );
    }

    throw new HttpException(
      {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: `Failed to ${operation}: ${error.message}`,
        operation,
      },
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }

  /**
   * 새 포스트 생성
   */
  async create(payload: any): Promise<WordPressPost> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<WordPressPost>(
          `${this.apiUrl}/posts`,
          payload,
          { headers: this.authHeaders },
        ),
      );

      this.logger.log(`Created post with ID: ${response.data.id}`);
      return response.data;
    } catch (error) {
      console.log(this.apiUrl);
      console.log(payload);
      console.log('--------------------------------');
      console.log(error);
      this.handleError(error, 'create post');
    }
  }
}
