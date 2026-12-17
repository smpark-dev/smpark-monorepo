import { inject, injectable } from 'inversify';
import { MongoClient, Collection, Document } from 'mongodb';

@injectable()
class MongoDB {
  private client: MongoClient | undefined;
  private dbName: string;
  private url: string;

  constructor(@inject('DbURL') url: string, @inject('DbName') dbName: string) {
    this.url = url;
    this.dbName = dbName;
  }

  async connect(): Promise<void> {
    try {
      this.client = await new MongoClient(this.url).connect();
      console.log('Connected to MongoDB!');
    } catch (error) {
      throw new Error('Failed to connect to MongoDB');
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
