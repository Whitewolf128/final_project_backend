import { afterEach, describe, expect, it, jest } from "@jest/globals";
import type { DocumentSnapshot } from "firebase-admin/firestore";
import { getDocumentById } from "../src/api/v1/repositories/firestoreRepository";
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

afterEach(() => {
    jest.clearAllMocks();
});

describe("character service", () => {
    it("creates, retrieves, updates, and deletes a character", async () => {
        const created = await createCharacter(validCharacter);

        expect(created.plantOrZombie).toBe("Plant");
        expect(typeof created.createdAt.getTime()).toBe("number");
        expect(typeof created.updatedAt.getTime()).toBe("number");
        expect(await getAllCharacter()).toContainEqual(created);

        const updated = await updateCharacter(validCharacter.id, {
            ...validCharacter,
            name: "Updated Peashooter",
        });

        expect(updated.name).toBe("Updated Peashooter");
        expect(updated.updatedAt.getTime()).toBeGreaterThanOrEqual(created.updatedAt.getTime());

        await deleteCharacters(validCharacter.id);
        expect(await getAllCharacter()).not.toContainEqual(updated);
    });

    it("throws when updating or deleting an unknown character", async () => {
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
        const snapshot = {
            id: "987657",
            data: () => ({ ...validCharacter, createdAt: new Date() }),
        } as unknown as DocumentSnapshot;
        jest.mocked(getDocumentById).mockResolvedValue(snapshot);

        const character = await getCharacterById(987657);

        expect(character).toMatchObject({ ...validCharacter, id: 987657 });
    });
});