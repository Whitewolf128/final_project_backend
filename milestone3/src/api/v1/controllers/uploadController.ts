// defines imports
import { NextFunction, Request, Response } from 'express';
import { HTTP_STATUS } from '../../../constants/httpConstants';
import { uploadCharacterPhoto } from '../services/uploadService';

// Allows users to upload characters.
export const uploadCharacterPhotoController = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  if (!req.file) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ error: 'No photo uploaded.' });
    return;
  }

  try {
    const character = await uploadCharacterPhoto(
      Number(req.params.id),
      req.file,
    );
    res.status(HTTP_STATUS.OK).json({
      message: 'Character photo uploaded successfully.',
      data: character,
    });
  } catch (error: unknown) {
    next(error);
  }
};