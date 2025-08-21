import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { MessageDto } from './dto/message.dto';

@Injectable()
export class OpenaiService {
  private readonly openai: OpenAI;

  constructor(private readonly configService: ConfigService) {
    const configApiKey = this.configService.get<string>('OPENAI_API_KEY');
    const apiKey = configApiKey;

    
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is not configured');
    }

    this.openai = new OpenAI({
      apiKey,
    });
  }

  async generateResponse(messages: MessageDto[]) {
    try {
      const generated = await this.openai.chat.completions.create({
        model: 'gpt-5',
        messages: messages as OpenAI.Chat.Completions.ChatCompletionMessageParam[],
      });
      console.log("generated: ", generated)
      console.log("generated.choices", generated.choices)
      return generated.choices[0]?.message?.content || '';
    } catch (error) {
      throw new Error(`Failed to generate response: ${error.message}`);
    }
  }
}
