import { MongoClient } from 'mongodb';

import type { Collection } from 'mongodb';

// 어느 장의 무엇인지. item은 답(answer:질문id), 빈칸 채우기(quiz), 메모(memo) 가운데 하나다
export type RecordKey = { topic: string; chapter: string; item: string };
export type StudyRecord = RecordKey & { value: string; updatedAt: Date };
type StudyRecordDocument = StudyRecord & { sub: string };

/** 공부 기록 저장소. 모든 조회와 변경에 주인(sub)이 들어간다 */
export interface StudyRecordRepository {
  find(sub: string, chapter?: { topic: string; chapter: string }): Promise<StudyRecord[]>;
  count(sub: string): Promise<number>;
  exists(sub: string, key: RecordKey): Promise<boolean>;
  save(sub: string, key: RecordKey, value: string, updatedAt: Date): Promise<void>;
  remove(sub: string, key: RecordKey): Promise<void>;
}

/**
 * MongoDB 구현. 처음 쓸 때 연결하고 인덱스를 만든다.
 * 서버를 켤 때 연결하지 않는 이유: DB가 잠깐 멈춰도 DB를 쓰지 않는 API는 계속 답해야 한다.
 */
export const createMongoStudyRecordRepository = (uri: string, dbName: string) => {
  // 응답이 없는 DB를 오래(기본 30초) 기다리지 않는다
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  let ready: Promise<Collection<StudyRecordDocument>> | undefined;

  const prepare = async () => {
    const records = client.db(dbName).collection<StudyRecordDocument>('study_records');
    // 한 사람의 한 칸에는 기록이 하나만 있다. 앞의 칸(sub, topic, chapter)은 조회에도 쓰인다
    await records.createIndex(
      { sub: 1, topic: 1, chapter: 1, item: 1 },
      { unique: true, name: 'study_records_owner_item_unique' },
    );
    return records;
  };

  const collection = () => {
    // 실패하면 저장하지 않아 다음 요청 때 다시 시도한다
    ready ??= prepare().catch((error) => {
      ready = undefined;
      throw error;
    });
    return ready;
  };

  const repository: StudyRecordRepository = {
    async find(sub, chapter) {
      const records = await collection();
      return records
        .find({ sub, ...chapter }, { projection: { _id: 0, sub: 0 } })
        .sort({ topic: 1, chapter: 1, item: 1 })
        .toArray();
    },
    async count(sub) {
      return (await collection()).countDocuments({ sub });
    },
    async exists(sub, { topic, chapter, item }) {
      return (await (await collection()).findOne({ sub, topic, chapter, item })) !== null;
    },
    async save(sub, { topic, chapter, item }, value, updatedAt) {
      await (
        await collection()
      ).updateOne({ sub, topic, chapter, item }, { $set: { value, updatedAt } }, { upsert: true });
    },
    async remove(sub, { topic, chapter, item }) {
      await (await collection()).deleteOne({ sub, topic, chapter, item });
    },
  };

  return { ...repository, close: () => client.close() };
};
