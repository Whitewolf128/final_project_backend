// import needed libraries.
import { randomUUID } from 'crypto';
import { getStorage } from 'firebase-admin/storage';
import { HTTP_STATUS } from '../../../constants/httpConstants';
import { AppError } from '../errors/errors';
import { Character } from '../models/characterModel';
import * as characterService from './characterService';

//allowed image types
const imageTypes = {
  'image/jpeg': {
    extension: 'jpg',
    signature: (buffer: Buffer) =>
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff,
  },
  'image/png': {
    extension: 'png',
    signature: (buffer: Buffer) =>
      buffer.length >= 8 &&
      buffer.subarray(0, 8).equals(
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      ),
  },
  'image/webp': {
    extension: 'webp',
    signature: (buffer: Buffer) =>
      buffer.length >= 12 &&
      buffer.toString('ascii', 0, 4) === 'RIFF' &&
      buffer.toString('ascii', 8, 12) === 'WEBP',
  },
} as const;

// function that uploads character photo
export const uploadCharacterPhoto = async (
  id: number,
  file: Express.Multer.File,
): Promise<Character> => {
  const imageType = imageTypes[file.mimetype as keyof typeof imageTypes];
  if (!imageType || !imageType.signature(file.buffer)) {
    throw new AppError(
      'The uploaded file is not a valid JPEG, PNG, or WebP photo.',
      'INVALID_IMAGE',
      HTTP_STATUS.BAD_REQUEST,
    );
  }

  // gets firebase bucket so it could upload to firebase. 
  // need to pay for service to make it work.
  const bucketName = process.env.FIREBASE_STORAGE_BUCKET?.trim();
  if (!bucketName) {
    throw new AppError(
      'FIREBASE_STORAGE_BUCKET must be set to your Firebase Storage bucket.',
      'STORAGE_NOT_CONFIGURED',
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
    );
  }

  await characterService.getCharacterById(id);

  const objectName = `characters/${id}/${randomUUID()}.${imageType.extension}`;
  const downloadToken = randomUUID();
  const storageFile = getStorage().bucket(bucketName).file(objectName);
  await storageFile.save(file.buffer, {
    metadata: {
      contentType: file.mimetype,
      metadata: { firebaseStorageDownloadTokens: downloadToken },
    },
  });

  const photoUrl = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucketName)}/o/${encodeURIComponent(objectName)}?alt=media&token=${downloadToken}`;

  try {
    return await characterService.updateCharacter(id, { photoUrl });
  } catch (error) {
    try {
      await storageFile.delete();
    } catch (cleanupError) {
      console.error('Failed to remove photo after character update failed.', cleanupError);
    }
    throw error;
  }
};