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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateSubmissionDto = exports.PreferencesDto = exports.ProfileDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const AGE_RANGE = ['under 13', 'teen', '20s', '30s', '40+'];
const CONTENT_TYPE = ['Trend', 'Detail'];
const GOAL = ['Inform', 'Spark interest', 'Persuade'];
const TONE = ['Friendly', 'Neutral', 'Professional'];
const KNOWLEDGE = ['Beginner', 'Intermediate', 'Advanced'];
class ProfileDto {
    ageRange;
    country;
    interests;
    description;
}
exports.ProfileDto = ProfileDto;
__decorate([
    (0, class_validator_1.IsIn)(AGE_RANGE),
    __metadata("design:type", Object)
], ProfileDto.prototype, "ageRange", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], ProfileDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], ProfileDto.prototype, "interests", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProfileDto.prototype, "description", void 0);
class PreferencesDto {
    topic;
    contentType;
    goal;
    tone;
    knowledgeLevel;
}
exports.PreferencesDto = PreferencesDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], PreferencesDto.prototype, "topic", void 0);
__decorate([
    (0, class_validator_1.IsIn)(CONTENT_TYPE),
    __metadata("design:type", Object)
], PreferencesDto.prototype, "contentType", void 0);
__decorate([
    (0, class_validator_1.IsIn)(GOAL),
    __metadata("design:type", Object)
], PreferencesDto.prototype, "goal", void 0);
__decorate([
    (0, class_validator_1.IsIn)(TONE),
    __metadata("design:type", Object)
], PreferencesDto.prototype, "tone", void 0);
__decorate([
    (0, class_validator_1.IsIn)(KNOWLEDGE),
    __metadata("design:type", Object)
], PreferencesDto.prototype, "knowledgeLevel", void 0);
class CreateSubmissionDto {
    profile;
    preferences;
}
exports.CreateSubmissionDto = CreateSubmissionDto;
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => ProfileDto),
    __metadata("design:type", ProfileDto)
], CreateSubmissionDto.prototype, "profile", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => PreferencesDto),
    __metadata("design:type", PreferencesDto)
], CreateSubmissionDto.prototype, "preferences", void 0);
//# sourceMappingURL=create-submission.dto.js.map