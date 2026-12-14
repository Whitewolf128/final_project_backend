import { Router } from 'express';
import { upload, uploadErrorHandler } from '../middleware/upload';
import { uploadCharacterPhotoController } from '../controllers/uploadController';
import { validateRequest } from '../middleware/validate';
import { characterSchemas } from '../validations/characterValidation';

const router = Router();

router.post(
  '/:id/photo',
  validateRequest(characterSchemas.photo),
  upload.single('file'),
  uploadCharacterPhotoController,
);
router.use(uploadErrorHandler);

export default router;