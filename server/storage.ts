import { type GestureHistory, type InsertGestureHistory } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getRecentGestures(limit: number): Promise<GestureHistory[]>;
  saveGesture(gesture: InsertGestureHistory): Promise<GestureHistory>;
  clearHistory(): Promise<void>;
}

export class MemStorage implements IStorage {
  private gestures: Map<string, GestureHistory>;

  constructor() {
    this.gestures = new Map();
  }

  async getRecentGestures(limit: number): Promise<GestureHistory[]> {
    const all = Array.from(this.gestures.values());
    all.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    return all.slice(0, limit);
  }

  async saveGesture(insertGesture: InsertGestureHistory): Promise<GestureHistory> {
    const id = randomUUID();
    const gesture: GestureHistory = {
      ...insertGesture,
      id,
      timestamp: new Date(),
    };
    this.gestures.set(id, gesture);
    return gesture;
  }

  async clearHistory(): Promise<void> {
    this.gestures.clear();
  }
}

export const storage = new MemStorage();
