import { ErrorRequestHandler } from 'express';
import multer from 'multer';
import { HTTP_STATUS } from '../../../constants/httpConstants';
import { AppError } from '../errors/errors';

const allowedImageTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (!allowedImageTypes.has(file.mimetype)) {
      callback(new AppError(
        'Only JPEG, PNG, and WebP photos are allowed.',
        'UNSUPPORTED_FILE_TYPE',
        HTTP_STATUS.BAD_REQUEST,
      ));
      return;
    }

    callback(null, true);
  },
});

export const uploadErrorHandler: ErrorRequestHandler = (
  error: unknown,
  _req,
  res,
  _next,
) => {
  if (error instanceof multer.MulterError) {
    const statusCode =
      error.code === 'LIMIT_FILE_SIZE'
        ? HTTP_STATUS.PAYLOAD_TOO_LARGE
        : HTTP_STATUS.BAD_REQUEST;
    res.status(statusCode).json({ error: error.message });
    return;
  }

  if (error instanceof AppError) {
    res.status(error.statusCode).json({ error: error.message });
    return;
  }

  console.error(error);
  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    error: 'Photo upload failed.',
  });
};