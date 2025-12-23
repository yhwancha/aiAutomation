"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var WordpressService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WordpressService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
let WordpressService = WordpressService_1 = class WordpressService {
    httpService;
    configService;
    logger = new common_1.Logger(WordpressService_1.name);
    baseUrl;
    username;
    appPassword;
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.baseUrl = this.configService.get('wordpress.baseUrl', '');
        this.username = this.configService.get('wordpress.username', '');
        this.appPassword = this.configService.get('wordpress.appPassword', '');
    }
    get apiUrl() {
        return `${this.baseUrl}/wp-json/wp/v2`;
    }
    get authHeaders() {
        const token = Buffer.from(`${this.username}:${this.appPassword}`).toString('base64');
        return {
            Authorization: `Basic ${token}`,
            'Content-Type': 'application/json',
        };
    }
    handleError(error, operation) {
        this.logger.error(`WordPress API Error [${operation}]:`, error.message);
        if (error.response) {
            const status = error.response.status;
            const message = error.response.data?.message || error.response.statusText;
            throw new common_1.HttpException({
                statusCode: status,
                message: `WordPress API Error: ${message}`,
                operation,
            }, status);
        }
        throw new common_1.HttpException({
            statusCode: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            message: `Failed to ${operation}: ${error.message}`,
            operation,
        }, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
    }
    async create(payload) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.apiUrl}/posts`, payload, { headers: this.authHeaders }));
            this.logger.log(`Created post with ID: ${response.data.id}`);
            return response.data;
        }
        catch (error) {
            console.log(this.apiUrl);
            console.log(payload);
            console.log('--------------------------------');
            console.log(error);
            this.handleError(error, 'create post');
        }
    }
};
exports.WordpressService = WordpressService;
exports.WordpressService = WordpressService = WordpressService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], WordpressService);
//# sourceMappingURL=wordpress.service.js.map