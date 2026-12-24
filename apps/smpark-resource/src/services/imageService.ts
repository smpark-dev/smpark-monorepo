import fs from 'fs/promises';

import path from 'path';
import sharp from 'sharp';

export type GalleryImage = { name: string; data: string; blurDataUrl: string };

const MIME_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
};

// 흐린 미리보기(10px). 이미지가 다 받아지기 전에 자리를 채우는 용도
const blurDataUrl = async (image: Buffer): Promise<string> => {
  const blurred = await sharp(image).resize(10, 10, { fit: 'inside' }).blur(5).toBuffer();
  return `data:image/jpeg;base64,${blurred.toString('base64')}`;
};

// 폴더의 이미지 파일을 base64와 흐린 미리보기로 만든다. 읽지 못한 파일은 건너뛴다(한 장 때문에 전체가 실패하지 않게)
const loadImages = async (imagesDir: string): Promise<GalleryImage[]> => {
  const files = await fs.readdir(imagesDir);
  const images = await Promise.all(
    files
      .filter((file) => path.extname(file).toLowerCase() in MIME_TYPES)
      .map(async (file) => {
        try {
          const image = await fs.readFile(path.join(imagesDir, file));
          const mime = MIME_TYPES[path.extname(file).toLowerCase()];
          return {
            name: file,
            data: `data:${mime};base64,${image.toString('base64')}`,
            blurDataUrl: await blurDataUrl(image),
          };
        } catch (error) {
          console.error(`[resource] 이미지를 읽지 못함: ${file}`, error);
          return null;
        }
      }),
  );
  return images.filter((image): image is GalleryImage => image !== null);
};

/**
 * 갤러리 이미지 목록
 * 이미지는 서버가 떠 있는 동안 바뀌지 않으므로 처음 한 번만 만들고 다시 쓴다.
 * (예전: 요청마다 9장을 읽고 흐린 미리보기를 새로 만들었다)
 * 동시에 첫 요청이 여러 개 와도 한 번만 만들도록 "만드는 중인 작업(Promise)"을 함께 기다리게 한다.
 * 만들다 실패하면 저장하지 않아, 다음 요청 때 다시 시도한다.
 */
export const createImageService = (imagesDir: string) => {
  let cached: Promise<GalleryImage[]> | undefined;
  return {
    listImages(): Promise<GalleryImage[]> {
      cached ??= loadImages(imagesDir).catch((error) => {
        cached = undefined;
        throw error;
      });
      return cached;
    },
  };
};

export type ImageService = ReturnType<typeof createImageService>;
