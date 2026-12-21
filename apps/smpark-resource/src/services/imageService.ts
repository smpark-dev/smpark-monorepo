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

/**
 * 갤러리 이미지 목록: 폴더의 이미지 파일을 base64와 흐린 미리보기로 만든다.
 * 읽지 못한 파일은 건너뛴다(한 장 때문에 전체가 실패하지 않게).
 */
export const createImageService = (imagesDir: string) => ({
  async listImages(): Promise<GalleryImage[]> {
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
  },
});

export type ImageService = ReturnType<typeof createImageService>;
