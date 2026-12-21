import { inject, injectable } from 'inversify';
import { createClient, RedisClientType } from 'redis';

import { TYPES } from '@constants/di';

@injectable()
class Redis {
  private client: RedisClientType | undefined;
  private url: string;

  constructor(@inject(TYPES.RedisURL) url: string) {
    this.url = url;
  }

  async connect(): Promise<void> {
    try {
      this.client = createClient({ url: this.url });
      this.client.on('error', (err) => console.error('Redis Client Error', err));
      await this.client.connect();
      console.log('Connected to Redis!');
    } catch (error) {
      // 원래 에러를 cause로 함께 넘긴다: 메시지는 "무엇이 실패했나", cause는 "왜"(인증 실패, 주소 오류 등)
      throw new Error('Failed to connect to Redis', { cause: error });
    }
  }

  getClient(): RedisClientType {
    if (!this.client) {
      throw new Error('Redis not connected');
    }
    return this.client;
  }

  async close(): Promise<void> {
    if (this.client) {
      await this.client.quit();
      this.client = undefined;
      console.log('Disconnected from Redis');
    }
  }
}

export default Redis;
