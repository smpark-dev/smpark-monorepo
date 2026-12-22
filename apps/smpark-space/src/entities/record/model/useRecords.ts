'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { useCallback } from 'react';

import {
  AccountUnavailableError,
  listAccountRecords,
  saveAccountRecord,
} from '../api/accountRecords';
import { isSame, listDeviceRecords, saveDeviceRecord } from '../lib/deviceRecords';
import { hasAccount } from '../lib/hasAccount';

import type { IChapterRef, IStudyRecord, RecordPlace } from './types';
import type { Query } from '@tanstack/react-query';

interface ILoaded {
  place: RecordPlace;
  records: IStudyRecord[];
}

const load = async (hasAccount: boolean, chapter?: IChapterRef): Promise<ILoaded> => {
  if (hasAccount) {
    try {
      return { place: 'account', records: await listAccountRecords(chapter) };
    } catch (error) {
      // 잠깐의 오류를 기기 저장으로 넘기면 계정의 기록이 사라진 것처럼 보인다. 꺼 둔 서버일 때만 넘긴다
      if (!(error instanceof AccountUnavailableError)) throw error;
    }
  }
  return { place: 'device', records: listDeviceRecords(chapter) };
};

/**
 * 공부 기록을 읽고 저장한다. 로그인했으면 계정에, 로그인하지 않았거나 게스트면 이 브라우저에 둔다.
 * 장을 주지 않으면 모든 장의 기록을 읽는다.
 */
export const useRecords = (chapter?: IChapterRef) => {
  const { data: session, status } = useSession();
  const client = useQueryClient();
  // 다른 사람이 로그인하면 앞 사람의 기록이 보이지 않게 주인을 열쇠에 넣는다. 계정이 없으면 null
  // 구글과 깃허브의 사용자 번호가 같을 수 있어 로그인한 곳도 함께 넣는다
  const owner =
    session && hasAccount(session.provider) && !session.error
      ? `${session.provider}:${session.user.id}`
      : null;

  const { data, isError, refetch } = useQuery({
    queryKey: ['study-records', owner, chapter],
    queryFn: () => load(owner !== null, chapter),
    enabled: status !== 'loading',
    retry: 1,
  });
  const place = data?.place;

  const save = useCallback(
    async (record: IStudyRecord) => {
      if (!place) throw new Error('기록을 아직 불러오지 못했습니다');
      if (place === 'account') await saveAccountRecord(record);
      else saveDeviceRecord(record);

      // 이미 불러온 목록 가운데 이 기록이 들어가는 것(그 장, 전체)도 새 값으로 바꾼다
      const holdsRecord = ({ queryKey }: Query) => {
        const listed = queryKey[2] as IChapterRef | undefined;
        return !listed || (listed.topic === record.topic && listed.chapter === record.chapter);
      };
      const filter = { queryKey: ['study-records', owner], predicate: holdsRecord };
      client.setQueriesData<ILoaded>(filter, (loaded) => {
        if (!loaded) return loaded;
        const others = loaded.records.filter((saved) => !isSame(saved, record));
        return { ...loaded, records: record.value.trim() ? [...others, record] : others };
      });
    },
    [client, owner, place],
  );

  return { place, records: data?.records, isError, refetch, save };
};
