import { requestStudyApi } from '@/shared/study-api';

import type { IProjectNotes } from '../model/types';

const ENDPOINT = '/api/study/owner-notes';

export const loadProjectNotes = async (): Promise<IProjectNotes> =>
  (await requestStudyApi(ENDPOINT)).json();

export const replaceProjectNotes = async (json: string) => {
  await requestStudyApi(ENDPOINT, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: json,
  });
};
