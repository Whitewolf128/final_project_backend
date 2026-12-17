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

    it('accepts valid JPEG and WebP image signatures', async () => {
        const jpeg = {
            buffer: Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
            mimetype: 'image/jpeg',
        } as Express.Multer.File;
        const webp = {
            buffer: Buffer.concat([
                Buffer.from('RIFF'),
                Buffer.from([0, 0, 0, 0]),
                Buffer.from('WEBP'),
            ]),
            mimetype: 'image/webp',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, jpeg)).resolves.toBeDefined();
        await expect(uploadCharacterPhoto(17, webp)).resolves.toBeDefined();
        expect(mockSave).toHaveBeenCalledTimes(2);
    });

    it('rejects unsupported MIME types before checking storage', async () => {
        const file = {
            buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47]),
            mimetype: 'image/gif',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, file)).rejects.toMatchObject({
            code: 'INVALID_IMAGE',
            statusCode: 400,
        });
        expect(mockSave).not.toHaveBeenCalled();
    });

    it('rejects an unknown character before uploading', async () => {
        jest.mocked(characterService.getCharacterById).mockRejectedValue(
            new Error('Character with ID 17 not found')
        );
        const file = {
            buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
            mimetype: 'image/png',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, file)).rejects.toThrow(
            'Character with ID 17 not found'
        );
        expect(mockSave).not.toHaveBeenCalled();
    });

    it('cleans up the uploaded object when character persistence fails', async () => {
        jest.mocked(characterService.updateCharacter).mockRejectedValue(
            new Error('character update failed')
        );
        const file = {
            buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
            mimetype: 'image/png',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, file)).rejects.toThrow(
            'character update failed'
        );
        expect(mockSave).toHaveBeenCalled();
        expect(mockDelete).toHaveBeenCalled();
    });

    it('preserves the update error if cleanup also fails', async () => {
        jest.mocked(characterService.updateCharacter).mockRejectedValue(
            new Error('character update failed')
        );
        mockDelete.mockRejectedValue(new Error('cleanup failed'));
        const file = {
            buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
            mimetype: 'image/png',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, file)).rejects.toThrow(
            'character update failed'
        );
    });

    it('does not persist the character when Firebase Storage.save fails', async () => {
        mockSave.mockRejectedValue(new Error('Firebase upload failed'));
        const file = {
            buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
            mimetype: 'image/png',
        } as Express.Multer.File;

        await expect(uploadCharacterPhoto(17, file)).rejects.toThrow(
            'Firebase upload failed'
        );
        expect(characterService.updateCharacter).not.toHaveBeenCalled();
    });
});
