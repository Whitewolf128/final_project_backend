import { getStorage } from 'firebase-admin/storage';
import { jest, describe, expect, it, beforeEach, afterEach } from '@jest/globals';
import * as characterService from '../src/api/v1/services/characterService';
import { uploadCharacterPhoto } from '../src/api/v1/services/uploadService';

jest.mock('firebase-admin/storage', () => ({
    getStorage: jest.fn(),
}));

jest.mock('../src/api/v1/services/characterService', () => ({
    getCharacterById: jest.fn(),
    updateCharacter: jest.fn(),
}));

const mockSave = jest.fn<(buffer: Buffer, options: object) => Promise<void>>();
const mockDelete = jest.fn<() => Promise<void>>();

describe('Upload Service - uploadCharacterPhoto', () => {
    const originalBucket = process.env.FIREBASE_STORAGE_BUCKET;

    beforeEach(() => {
        process.env.FIREBASE_STORAGE_BUCKET = 'test-project.firebasestorage.app';
        mockSave.mockResolvedValue(undefined);
        mockDelete.mockResolvedValue(undefined);

        jest.mocked(getStorage).mockReturnValue({
            bucket: jest.fn().mockReturnValue({
                file: jest.fn().mockReturnValue({
                    save: mockSave,
                    delete: mockDelete,
                }),
            }),
        } as unknown as ReturnType<typeof getStorage>);

        jest.mocked(characterService.getCharacterById).mockResolvedValue({
            id: 17,
        } as Awaited<ReturnType<typeof characterService.getCharacterById>>);
        jest.mocked(characterService.updateCharacter).mockImplementation(
            async (id, fields) =>
                ({
                    id,
                    ...fields,
                }) as Awaited<ReturnType<typeof characterService.updateCharacter>>,
        );
    });

    afterEach(() => {
        if (originalBucket === undefined) {
            delete process.env.FIREBASE_STORAGE_BUCKET;
        } else {
            process.env.FIREBASE_STORAGE_BUCKET = originalBucket;
        }
        jest.clearAllMocks();
    });

    it('uploads a valid image and persists its Firebase URL on the character', async () => {
        const file = {
            buffer: Buffer.from([
                0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
            ]),
            mimetype: 'image/png',
        } as Express.Multer.File;

        const result = await uploadCharacterPhoto(17, file);

        expect(mockSave).toHaveBeenCalledWith(
            file.buffer,
            expect.objectContaining({
                metadata: expect.objectContaining({
                    contentType: 'image/png',
                }),
            }),
        );
        expect(characterService.updateCharacter).toHaveBeenCalledWith(
            17,
            expect.objectContaining({
                photoUrl: expect.stringContaining(
                    'https://firebasestorage.googleapis.com/v0/b/',
                ),
            }),
        );
        expect(result.photoUrl).toContain(
            'https://firebasestorage.googleapis.com/v0/b/',
        );
    });

    it('rejects file content that does not match its image type', async () => {
        const file = {
            buffer: Buffer.from('not an image'),
            mimetype: 'image/png',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, file)).rejects.toThrow(
            'The uploaded file is not a valid JPEG, PNG, or WebP photo.',
        );
        expect(mockSave).not.toHaveBeenCalled();
        expect(characterService.updateCharacter).not.toHaveBeenCalled();
    });

    it('requires a Firebase Storage bucket to be configured', async () => {
        delete process.env.FIREBASE_STORAGE_BUCKET;

        const file = {
            buffer: Buffer.from([
                0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
            ]),
            mimetype: 'image/png',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, file)).rejects.toThrow(
            'FIREBASE_STORAGE_BUCKET must be set to your Firebase Storage bucket.',
        );
        expect(mockSave).not.toHaveBeenCalled();
    });
});
