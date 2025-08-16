import type { Timestamp, FieldValue } from "firebase/firestore";

export interface LastMessage {
  text: string;
  senderId: string;
  timestamp: Timestamp;
}

export interface Room {
  id: string;
  participants: string[];
  createdAt: Timestamp | FieldValue;
  lastMessage: LastMessage | null;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: Timestamp;
}
