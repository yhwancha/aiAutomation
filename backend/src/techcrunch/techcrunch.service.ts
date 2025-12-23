import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import Parser from 'rss-parser';
import OpenAI from 'openai';
import { ConfigService } from '@nestjs/config';
import { WordpressService } from '../wordpress/wordpress.service';

interface FeedItem {
  title?: string;
  link?: string;
  isoDate?: string;
  categories?: string[];
  contentSnippet?: string;
}

@Injectable()
export class TechcrunchService {
  private readonly logger = new Logger(TechcrunchService.name);
  private readonly parser = new Parser();
  private readonly openai: OpenAI;
  private readonly feedUrl = 'https://techcrunch.com/feed/';

  constructor(
    private readonly configService: ConfigService,
    private readonly wordpressService: WordpressService,
  ) {
    const apiKey = this.configService.get<string>('openai.apiKey', '');
    this.openai = new OpenAI({ apiKey });
  }

  private isAiCategory(item: FeedItem): boolean {
    const cats = item.categories || [];
    return cats.some((c) => c.toLowerCase().includes('ai'));
  }

  private buildPrompt(items: FeedItem[]): string {
    const bullet = items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.title} (${i.link}) - ${i.contentSnippet ?? ''}`,
      )
      .join('\n');

    return `
You are a tech writer. Using the following 3 AI-related TechCrunch articles, write one Korean blog post for WordPress:

Sources:
${bullet}

Requirements:
- Language: Korean
- Tone: Professional but concise
- Output in Markdown with:
  - H1 title
  - Short intro
  - 3–5 bullet takeaways
  - Main body (~500-800 words)
  - Closing summary
- Do NOT include the word "TechCrunch" in the title; you can mention in body.
`;
  }

  async publishFromFeed() {
    try {
      const feed = await this.parser.parseURL(this.feedUrl);
      const aiItems = (feed.items as FeedItem[])
        .filter((item) => this.isAiCategory(item))
        .slice(0, 3);

      if (aiItems.length === 0) {
        throw new InternalServerErrorException('No AI articles found in feed');
      }

      const prompt = this.buildPrompt(aiItems);

      const completion = await this.openai.responses.create({
        model: this.configService.get<string>('openai.model', 'gpt-4o-mini'),
        input: prompt,
      });

      const content = completion.output_text;

      // Title: first line (H1) or fallback
      const title =
        content?.split('\n').find((line) => line.startsWith('#'))?.replace(/^#\s*/, '') ||
        `AI Digest - ${new Date().toISOString().slice(0, 10)}`;

      const wpPost = await this.wordpressService.create({
        title,
        content,
        status: 'publish',
      });

      return { title, link: wpPost.link, wordpressId: wpPost.id };
    } catch (error) {
      this.logger.error('Failed to publish from feed', error as any);
      throw new InternalServerErrorException('Failed to publish article');
    }
  }
}

