import { inject, injectable } from 'inversify';
import { MongoClient, Collection, Document } from 'mongodb';

import { TYPES } from '@constants/di';

@injectable()
class MongoDB {
  private client: MongoClient | undefined;
  private dbName: string;
  private url: string;

  constructor(@inject(TYPES.DbURL) url: string, @inject(TYPES.DbName) dbName: string) {
    this.url = url;
    this.dbName = dbName;
  }

  async connect(): Promise<void> {
    try {
      this.client = await new MongoClient(this.url).connect();
      console.log('Connected to MongoDB!');
    } catch (error) {
      // 원래 에러를 cause로 함께 넘긴다: 메시지는 "무엇이 실패했나", cause는 "왜"(인증 실패, 주소 오류 등)
      throw new Error('Failed to connect to MongoDB', { cause: error });
    }
  }

  getCollection<T extends Document>(name: string): Collection<T> {
    if (!this.client) {
      throw new Error('MongoDB not connected');
    }
    return this.client.db(this.dbName).collection(name);
  }

  getClient(): MongoClient {
    if (!this.client) {
      throw new Error('MongoDB not connected');
    }
    return this.client;
  }

  async close(): Promise<void> {
    if (this.client) {
      await this.client.close();
    }
  }
}

export default MongoDB;
