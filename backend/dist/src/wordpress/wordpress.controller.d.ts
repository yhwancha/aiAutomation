import { WordpressService } from './wordpress.service';
import { WordPressPost } from './types';
export declare class WordpressController {
    private readonly wordpressService;
    constructor(wordpressService: WordpressService);
    create(body: any): Promise<WordPressPost>;
}
