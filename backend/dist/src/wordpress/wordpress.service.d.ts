import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { WordPressPost } from './types';
export declare class WordpressService {
    private readonly httpService;
    private readonly configService;
    private readonly logger;
    private readonly baseUrl;
    private readonly username;
    private readonly appPassword;
    constructor(httpService: HttpService, configService: ConfigService);
    private get apiUrl();
    private get authHeaders();
    private handleError;
    create(payload: any): Promise<WordPressPost>;
}
