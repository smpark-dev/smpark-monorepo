import { createTextParser } from './parseText';

const PKCE = { term: 'PKCE', plain: '훔친 code를 못 쓰게 하는 장치' };
const CODE = { term: 'code', plain: '일회용 번호표' };
const parse = createTextParser([CODE, PKCE]);

describe('면접 노트의 글 나누기', () => {
  it('굵게와 코드를 나눈다. 태그는 글자로 남는다', () => {
    expect(parse('**먼저** `a**b` <b>', new Set())).toEqual([
      { kind: 'strong', pieces: [{ kind: 'text', text: '먼저' }] },
      { kind: 'text', text: ' ' },
      { kind: 'code', text: 'a**b' },
      { kind: 'text', text: ' <b>' },
    ]);
  });

  it('용어는 처음 한 번만, 한글 조사가 붙어도 찾는다', () => {
    const seen = new Set<string>();

    expect(parse('PKCE는', seen)[0]).toEqual({ kind: 'term', text: 'PKCE', entry: PKCE });
    expect(parse('PKCE를', seen)[0]).toEqual({ kind: 'text', text: 'PKCE' });
  });

  it('다른 낱말의 일부와 코드 안에서는 찾지 않는다', () => {
    expect(parse('code_verifier `code`', new Set()).map(({ kind }) => kind)).toEqual([
      'text',
      'code',
    ]);
  });

  it('용어가 없어도 글은 그대로 나온다', () => {
    expect(createTextParser([])('PKCE', new Set())).toEqual([{ kind: 'text', text: 'PKCE' }]);
  });
});
