import { afterEach, describe, expect, it, jest } from "@jest/globals";
import type {
    DocumentSnapshot,
    QuerySnapshot,
} from "firebase-admin/firestore";
import {
    createDocument,
    deleteDocument,
    getDocumentById,
    getDocuments,
    updateDocument,
} from "../src/api/v1/repositories/firestoreRepository";
import {
    createCharacter,
    deleteCharacters,
    getAllCharacter,
    getCharacterById,
    updateCharacter,
} from "../src/api/v1/services/characterService";

jest.mock("../src/api/v1/repositories/firestoreRepository", () => ({
    createDocument: jest.fn(),
    getDocuments: jest.fn(),
    getDocumentById: jest.fn(),
    updateDocument: jest.fn(),
    deleteDocument: jest.fn(),
}));

const validCharacter = {
    id: 987654,
    name: "Peashooter",
    type: "Peashooter",
    plantOrZombie: "Plant",
    rarity: "Common",
    element: "None",
    level: 1,
    mastery: "None",
    owned: true,
    role: "Attack",
    rating: 4.25,
};

const makeSnapshot = (
    id: string,
    data: Record<string, unknown>,
): DocumentSnapshot => ({
    id,
    data: () => data,
} as unknown as DocumentSnapshot);

afterEach(() => {
    jest.clearAllMocks();
});

describe("character service", () => {
    it("persists a new character in Firestore using its ID as the document ID", async () => {
        const created = await createCharacter(validCharacter);

        expect(createDocument).toHaveBeenCalledWith(
            "characters",
            expect.objectContaining({
                ...validCharacter,
                createdAt: expect.any(Date),
                updatedAt: expect.any(Date),
            }),
            validCharacter.id.toString(),
        );
        expect(created.plantOrZombie).toBe("Plant");
        expect(typeof created.createdAt.getTime()).toBe("number");
        expect(typeof created.updatedAt.getTime()).toBe("number");
    });

    it("retrieves characters from Firestore", async () => {
        const snapshot = makeSnapshot("987654", {
            ...validCharacter,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        jest.mocked(getDocuments).mockResolvedValue({
            docs: [snapshot],
        } as unknown as QuerySnapshot);

        const characters = await getAllCharacter();

        expect(getDocuments).toHaveBeenCalledWith("characters");
        expect(characters).toHaveLength(1);
        expect(characters[0]).toMatchObject(validCharacter);
    });

    it("updates and deletes a character in Firestore", async () => {
        const snapshot = makeSnapshot("987654", {
            ...validCharacter,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        jest.mocked(getDocumentById).mockResolvedValue(snapshot);

        const updated = await updateCharacter(validCharacter.id, {
            name: "Updated Peashooter",
            rating: 5,
        });

        expect(updateDocument).toHaveBeenCalledWith(
            "characters",
            validCharacter.id.toString(),
            expect.objectContaining({
                name: "Updated Peashooter",
                rating: 5,
                updatedAt: expect.any(Date),
            }),
        );
        expect(updated.name).toBe("Updated Peashooter");
        expect(updated.rating).toBe(5);

        await deleteCharacters(validCharacter.id);
        expect(deleteDocument).toHaveBeenCalledWith(
            "characters",
            validCharacter.id.toString(),
        );
    });

    it("throws when updating or deleting an unknown character", async () => {
        jest.mocked(getDocumentById).mockResolvedValue(null);

        await expect(updateCharacter(987655, validCharacter)).rejects.toThrow(
            "Character with ID 987655 not found"
        );
        await expect(deleteCharacters(987655)).rejects.toThrow(
            "Character with ID 987655 not found"
        );
    });

    it("throws a character-specific error when the Firestore document is missing", async () => {
        jest.mocked(getDocumentById).mockResolvedValue(null);

        await expect(getCharacterById(987656)).rejects.toThrow(
            "Character with ID 987656 not found"
        );
    });

    it("maps a Firestore document into a character", async () => {
        const snapshot = makeSnapshot("987657", {
            ...validCharacter,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
        jest.mocked(getDocumentById).mockResolvedValue(snapshot);

        const character = await getCharacterById(987657);

        expect(character).toMatchObject({ ...validCharacter, id: 987657 });
    });
});