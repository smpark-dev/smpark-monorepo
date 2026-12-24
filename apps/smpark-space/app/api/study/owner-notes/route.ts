import { createStudyProxy } from '@/shared/study-api/server/studyProxy';

const proxy = createStudyProxy('/study/owner-notes');

export { proxy as GET, proxy as PUT };
