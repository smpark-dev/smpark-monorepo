import fs from 'fs/promises';

import createError from 'http-errors';
import path, { dirname } from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

import env from '@configs/env';
import ClientsRepository from '@repository/UserRepository';

import type { AccessTokenPayload } from '@services/verifyAccessToken';

interface ImageData {
  name: string;
  data: string;
  blurDataUrl: string;
}

const generateBlurDataUrl = async (imageBuffer: Buffer): Promise<string> => {
  const blurredImage = await sharp(imageBuffer)
    .resize(10, 10, { fit: 'inside' })
    .blur(5)
    .toBuffer();

  return `data:image/jpeg;base64,${blurredImage.toString('base64')}`;
};

const getMimeType = (ext: string): string => {
  switch (ext.toLowerCase()) {
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.png':
      return 'image/png';
    case '.gif':
      return 'image/gif';
    case '.webp':
      return 'image/webp';
    default:
      return 'image/jpeg';
  }
};

// decoded: validateToken 미들웨어가 검증을 마친 access 토큰 내용
export const getImages = async (
  decoded: AccessTokenPayload,
  client: ClientsRepository,
): Promise<ImageData[]> => {
  try {
    const result = await client.findById(decoded.sub);
    if (!result) {
      throw createError(404, 'User not found');
    }

    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    const imagesDir = path.join(
      __dirname,
      env.nodeEnv === 'development' ? '../assets/images' : 'src/assets/images',
    );

    try {
      await fs.access(imagesDir);
    } catch {
      throw createError(500, 'Images directory not found');
    }

    const files = await fs.readdir(imagesDir);

    if (!files.length) {
      return [];
    }

    const images = await Promise.all(
      files
        .filter((file) => {
          const ext = path.extname(file).toLowerCase();
          return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
        })
        .map(async (file) => {
          try {
            const imageBuffer = await fs.readFile(path.join(imagesDir, file));
            const ext = path.extname(file);
            const blurDataUrl = await generateBlurDataUrl(imageBuffer);

            return {
              name: file,
              data: `data:${getMimeType(ext)};base64,${imageBuffer.toString('base64')}`,
              blurDataUrl,
            };
          } catch (error) {
            console.error(`Failed to read image ${file}:`, error);
            return null;
          }
        }),
    );

    return images.filter((image): image is ImageData => image !== null);
  } catch (error) {
    if (createError.isHttpError(error)) throw error;
    throw createError(500, 'Internal server error');
  }
};
