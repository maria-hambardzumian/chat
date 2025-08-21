import { Injectable } from '@nestjs/common';
import { CreateMessageDto, MessageDto } from './dto';
import { OpenaiService } from '../openai/openai.service';
import * as fs from 'fs';

const DEFAULT_HISTORY = {
  messages: [],
};

@Injectable()
export class ChatService {
  constructor(private readonly openaiService: OpenaiService) {}

  async createMessage(createMessageDto: CreateMessageDto) {
    const { content } = createMessageDto;

    if (!fs.existsSync('./history.json')) {
      fs.appendFileSync('./history.json', JSON.stringify(DEFAULT_HISTORY));
    }
    const readFile = fs.readFileSync('./history.json', 'utf8');

    const history = JSON.parse(readFile);
    const { messages } = history;
    messages.push({ role: 'user', content });
    
    try {
      const aiResponse = await this.openaiService.generateResponse(messages);
      messages.push({ role: 'assistant', content: aiResponse });
      
      fs.writeFileSync('./history.json', JSON.stringify({ messages }, null, 2));
      
      return { role: 'assistant', content: aiResponse };
    } catch (error) {
     console.log("ERRROR: ", error)
    }
  }
}

///ASK
