import { createServer } from 'node:http';

import { createChatDirectory } from '@services/chatDirectory';
import { createChatSites, REMEMBER_MS, RETRY_MS, STALE_MS } from '@services/chatSites';

import type { RegisteredSite } from '@services/chatDirectory';
import type { AddressInfo } from 'node:net';

const SHOP: RegisteredSite = { clientId: 'shop', origin: 'https://shop.example', version: 'v1' };

describe('채팅을 붙인 사이트', () => {
  let time: number;
  let findSite: jest.Mock;
  let isManager: jest.Mock;
  const create = () =>
    createChatSites({
      fixed: [{ clientId: 'space', origins: ['http://localhost:3000'], managers: ['owner'] }],
      directory: { findSite, isManager },
      now: () => time,
    });

  beforeEach(() => {
    time = 1_000_000;
    findSite = jest.fn(async (clientId: string) => (clientId === 'shop' ? SHOP : undefined));
    isManager = jest.fn(async () => true);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });
  afterEach(() => jest.restoreAllMocks());

  it('한꺼번에 와도 한 번만 묻고, 1분 동안 기억한다. 없는 사이트도 기억한다', async () => {
    const sites = create();
    await Promise.all([sites.find('shop'), sites.find('shop')]);
    await sites.find('shop');
    expect(findSite).toHaveBeenCalledTimes(1);

    time += REMEMBER_MS;
    await sites.find('shop');
    expect(findSite).toHaveBeenCalledTimes(2);

    expect(await sites.find('none')).toBeUndefined();
    await sites.find('none');
    expect(findSite).toHaveBeenCalledTimes(3);
  });

  it('번호로 볼 수 없는 값은 묻지 않는다', async () => {
    const sites = create();
    const values = [undefined, { $ne: '' }, '', '../manager', 'a'.repeat(201)];
    await Promise.all(values.map(async (value) => expect(await sites.find(value)).toBeUndefined()));
    expect(findSite).not.toHaveBeenCalled();
    await sites.find('a407a5c8-2bcc-4-박.kim');
    expect(findSite).toHaveBeenCalledTimes(1);
  });

  it('인증 서버가 멈추면 아는 것으로 버티고, 오래되면 503으로 알린다', async () => {
    const sites = create();
    await sites.find('shop');
    findSite.mockRejectedValue(new Error('down'));

    time += REMEMBER_MS;
    expect(await sites.find('shop')).toMatchObject({ origins: ['https://shop.example'] });
    await sites.find('shop');
    // 쉬는 동안에는 다시 묻지 않는다
    expect(findSite).toHaveBeenCalledTimes(2);

    time += STALE_MS;
    await expect(sites.find('shop')).rejects.toMatchObject({ status: 503 });

    findSite.mockResolvedValue(SHOP);
    time += RETRY_MS;
    expect(await sites.find('shop')).toBeDefined();
  });

  it('설정에 적어 둔 사이트는 인증 서버가 멈춰도 쓰고, 등록하면 더해진다', async () => {
    const sites = create();
    findSite.mockRejectedValue(new Error('down'));
    const space = await sites.find('space');
    expect(space).toMatchObject({ origins: ['http://localhost:3000'], managers: ['owner'] });
    expect(await sites.isManager(space!, 'owner', 'token')).toBe(true);
    expect(isManager).not.toHaveBeenCalled();

    findSite.mockResolvedValue({
      clientId: 'space',
      origin: 'https://space.example',
      version: 'v1',
    });
    time += RETRY_MS;
    const registered = await sites.find('space');
    expect(registered?.origins).toEqual(['http://localhost:3000', 'https://space.example']);
    expect(await sites.isManager(registered!, 'helper', 'token')).toBe(true);
  });

  it('인증 서버의 두 주소에 묻는다', async () => {
    const asked: string[] = [];
    const server = createServer((req, res) => {
      asked.push(`${req.url} ${req.headers.authorization ?? ''}`.trim());
      if (req.url === '/oauth/chat/manager') res.end(JSON.stringify({ is_manager: true }));
      else if (req.url === '/oauth/chat/sites/shop') {
        res.end(JSON.stringify({ client_id: 'shop', origin: SHOP.origin, version: 'v1' }));
      } else {
        res.statusCode = req.url === '/oauth/chat/sites/broken' ? 500 : 404;
        res.end();
      }
    });
    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', resolve);
    });
    // 설정에 이미 있는 공개키 주소를 그대로 쓴다. 경로는 버리고 서버만 본다
    const directory = createChatDirectory(
      `http://127.0.0.1:${(server.address() as AddressInfo).port}/.well-known/jwks.json`,
    );
    try {
      expect(await directory.findSite('shop')).toEqual(SHOP);
      expect(await directory.findSite('none')).toBeUndefined();
      await expect(directory.findSite('broken')).rejects.toThrow('500');
      expect(await directory.isManager('abc')).toBe(true);
      expect(asked).toContain('/oauth/chat/manager Bearer abc');
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });
});
