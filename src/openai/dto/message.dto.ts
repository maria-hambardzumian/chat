export interface MessageDto {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

