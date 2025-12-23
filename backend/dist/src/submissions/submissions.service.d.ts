import { Repository } from 'typeorm';
import { Submission } from './entities/submission.entity';
import { CreateSubmissionDto } from './dto/create-submission.dto';
import { ConfigService } from '@nestjs/config';
export declare class SubmissionsService {
    private readonly submissionsRepo;
    private readonly configService;
    private readonly logger;
    private readonly ai;
    constructor(submissionsRepo: Repository<Submission>, configService: ConfigService);
    private buildPrompt;
    create(dto: CreateSubmissionDto): Promise<{
        id: number;
        article: string;
    }>;
}
