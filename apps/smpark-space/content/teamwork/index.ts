import { gitBasics } from './01-git-basics/chapter';
import { gitMerge } from './02-git-merge/chapter';
import { experienceInterview } from './03-experience-interview/chapter';
import { workTerms } from './04-work-terms/chapter';
import { reviewCommunication } from './05-review-communication/chapter';

import type { Topic } from '@/entities/study';

// 새 챕터를 만들면 import와 아래 목록에 한 줄씩 추가한다(순서는 chapter.order로 정렬).
const CHAPTERS = [gitBasics, gitMerge, experienceInterview, workTerms, reviewCommunication];

export const teamwork: Topic = {
  slug: 'teamwork',
  title: '협업·업무',
  description: '첫 출근부터 쓰는 것들. Git으로 기록하고 합치는 법, 팀에서 일하는 방법까지.',
  chapters: CHAPTERS.sort((a, b) => a.order - b.order),
};
