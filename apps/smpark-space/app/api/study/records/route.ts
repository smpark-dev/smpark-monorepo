import { createStudyProxy } from '@/shared/study-api/server/studyProxy';

const proxy = createStudyProxy('/study/records');

export { proxy as GET, proxy as PUT };
