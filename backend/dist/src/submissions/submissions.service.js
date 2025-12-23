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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SubmissionsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubmissionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const submission_entity_1 = require("./entities/submission.entity");
const genai_1 = require("@google/genai");
const config_1 = require("@nestjs/config");
let SubmissionsService = SubmissionsService_1 = class SubmissionsService {
    submissionsRepo;
    configService;
    logger = new common_1.Logger(SubmissionsService_1.name);
    ai;
    constructor(submissionsRepo, configService) {
        this.submissionsRepo = submissionsRepo;
        this.configService = configService;
        const apiKey = this.configService.get('gemini.apiKey', '');
        this.ai = new genai_1.GoogleGenAI({ apiKey });
    }
    buildPrompt(dto) {
        const { profile, preferences } = dto;
        return `
Write a high-quality article for a reader with the following profile:
- Age: ${profile.ageRange}
- Country: ${profile.country}
- Interests: ${profile.interests.join(', ')}
- About them: ${profile.description || 'N/A'}

Article Preferences:
- Topic: ${preferences.topic}
- Length/Style: ${preferences.contentType} (Short trend or Deep detail)
- Goal: ${preferences.goal}
- Tone: ${preferences.tone}
- Knowledge Level: ${preferences.knowledgeLevel}

Please write the article in Markdown format. Use a compelling title. Keep it concise but informative.
    `;
    }
    async create(dto) {
        try {
            const prompt = this.buildPrompt(dto);
            const result = await this.ai.models.generateContent({
                model: 'gemini-3.0-flash',
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
            });
            const article = result.candidates?.[0]?.content?.parts
                ?.map((part) => ('text' in part ? part.text : ''))
                .join('')
                .trim() ?? '';
            const saved = await this.submissionsRepo.save(this.submissionsRepo.create({
                profile: dto.profile,
                preferences: dto.preferences,
                article,
            }));
            return { id: saved.id, article };
        }
        catch (error) {
            this.logger.error('Failed to generate or save submission', error);
            throw new common_1.InternalServerErrorException('Failed to generate article. Please try again later.');
        }
    }
};
exports.SubmissionsService = SubmissionsService;
exports.SubmissionsService = SubmissionsService = SubmissionsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(submission_entity_1.Submission)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService])
], SubmissionsService);
//# sourceMappingURL=submissions.service.js.map