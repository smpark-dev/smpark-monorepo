import fs from 'fs/promises';

import os from 'os';
import path from 'path';
import sharp from 'sharp';

import { createImageService } from '@services/imageService';

/**
 * 갤러리 이미지 캐시
 * 예전: 요청마다 이미지를 읽고 흐린 미리보기를 새로 만들었다.
 * 지금: 처음 한 번만 만들고 다시 쓴다. 실패하면 저장하지 않고 다음에 다시 시도한다.
 */
describe('갤러리 이미지 캐시', () => {
  let dir: string;

  beforeAll(async () => {
    dir = await fs.mkdtemp(path.join(os.tmpdir(), 'gallery-'));
    const png = await sharp({
      create: { width: 20, height: 20, channels: 3, background: '#e0115f' },
    })
      .png()
      .toBuffer();
    await fs.writeFile(path.join(dir, 'a.png'), png);
    await fs.writeFile(path.join(dir, 'note.txt'), '이미지 아님');
  });

  afterAll(async () => {
    await fs.rm(dir, { recursive: true, force: true });
  });

  it('이미지 파일만 base64와 흐린 미리보기로 만든다', async () => {
    const [image, ...rest] = await createImageService(dir).listImages();
    expect(rest).toHaveLength(0);
    expect(image.name).toBe('a.png');
    expect(image.data.startsWith('data:image/png;base64,')).toBe(true);
    expect(image.blurDataUrl.startsWith('data:image/jpeg;base64,')).toBe(true);
  });

  it('여러 번(동시에) 불러도 폴더는 한 번만 읽는다', async () => {
    const readdir = jest.spyOn(fs, 'readdir');
    const service = createImageService(dir);
    const [a, b] = await Promise.all([service.listImages(), service.listImages()]);
    const c = await service.listImages();
    expect(readdir).toHaveBeenCalledTimes(1);
    expect(a).toBe(b);
    expect(c).toBe(a);
    readdir.mockRestore();
  });

  it('만들다 실패하면 저장하지 않고 다음에 다시 시도한다', async () => {
    const missing = path.join(dir, 'not-yet');
    const service = createImageService(missing);
    await expect(service.listImages()).rejects.toThrow();
    // 폴더가 생긴 뒤에는 성공해야 한다(실패가 캐시되지 않았음)
    await fs.mkdir(missing);
    await expect(service.listImages()).resolves.toEqual([]);
  });
});
