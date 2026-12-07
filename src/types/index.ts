export type Role = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: Role;
  content: string;
  imageUrl?: string;
  createdAt: number;
  modelName?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

export interface ChatRequest {
  messages: { role: Role; content: string }[];
  model: string;
}
