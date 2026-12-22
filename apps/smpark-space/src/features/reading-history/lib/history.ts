export interface IVisit {
  // '분야/장'
  chapter: string;
  // 화면에 보일 장 이름(예: 네트워크 3장. HTTP)
  title: string;
  // 읽던 곳의 제목과 그 id. 아직 맨 위면 없다
  heading?: { id: string; text: string };
  // 마지막으로 본 때(ms)
  at: number;
}

export const MAX_VISITS = 20;

const isVisit = (value: unknown): value is IVisit => {
  if (typeof value !== 'object' || value === null) return false;
  const { chapter, title, heading, at } = value as Record<string, unknown>;
  const { id, text } = (heading ?? { id: '', text: '' }) as Record<string, unknown>;
  return (
    typeof chapter === 'string' &&
    typeof title === 'string' &&
    typeof at === 'number' &&
    typeof id === 'string' &&
    typeof text === 'string'
  );
};

export const parseVisits = (saved: string | null): IVisit[] => {
  try {
    const visits: unknown = JSON.parse(saved ?? '[]');
    return Array.isArray(visits) ? visits.filter(isVisit) : [];
  } catch {
    return [];
  }
};

/**
 * 본 장을 맨 앞에 둔다. 장마다 한 줄만 남기고, 오래된 것부터 버린다.
 * heading 없이 부르면(막 열었을 때) 전에 읽던 곳을 지우지 않는다.
 */
export const addVisit = (visits: IVisit[], visit: IVisit): IVisit[] => {
  const before = visits.find(({ chapter }) => chapter === visit.chapter);
  const heading = visit.heading ?? before?.heading;
  return [
    { ...visit, ...(heading && { heading }) },
    ...visits.filter(({ chapter }) => chapter !== visit.chapter),
  ].slice(0, MAX_VISITS);
};

export const hrefOf = ({ chapter, heading }: IVisit) =>
  `/topics/${chapter}${heading ? `#${encodeURIComponent(heading.id)}` : ''}`;
