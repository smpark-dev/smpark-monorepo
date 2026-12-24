import { addVisit, hrefOf, MAX_VISITS, parseVisits } from './history';

const HTTP = { chapter: 'network/http', title: 'HTTP', at: 1 };
const DNS = { chapter: 'infra/domain-dns', title: 'DNS', at: 2 };
const heading = { id: '2-무엇을-할지', text: '2. 무엇을 할지' };

describe('최근에 본 장', () => {
  it('같은 장은 한 줄만 남기고 맨 앞으로 옮긴다', () => {
    expect(addVisit([DNS, HTTP], { ...HTTP, at: 3 })).toEqual([{ ...HTTP, at: 3 }, DNS]);
  });

  it('다시 열기만 하면 전에 읽던 곳이 남고, 읽어 나가면 바뀐다', () => {
    const visits = addVisit([{ ...HTTP, heading }], { ...HTTP, at: 3 });
    const next = { id: 'next', text: '다음' };

    expect(visits[0].heading).toEqual(heading);
    expect(addVisit(visits, { ...HTTP, heading: next })[0].heading).toEqual(next);
  });

  it('정한 개수를 넘으면 오래된 것부터 버린다', () => {
    const many = Array.from({ length: MAX_VISITS }, (_, i) => ({ ...HTTP, chapter: `t/${i}` }));

    expect(addVisit(many, DNS)).toHaveLength(MAX_VISITS);
    expect(addVisit(many, DNS)[0]).toEqual(DNS);
  });

  it('읽던 제목으로 바로 가는 주소를 만든다', () => {
    expect(hrefOf(HTTP)).toBe('/topics/network/http');
    expect(decodeURIComponent(hrefOf({ ...HTTP, heading }))).toBe(
      '/topics/network/http#2-무엇을-할지',
    );
  });

  it('깨진 기록은 버린다', () => {
    expect(parseVisits('{')).toEqual([]);
    expect(parseVisits(JSON.stringify([HTTP, null, { chapter: 1 }]))).toEqual([HTTP]);
  });
});
