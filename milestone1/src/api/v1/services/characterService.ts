import { Character } from "../models/characterModel";
import {
    QuerySnapshot,
    DocumentData,
    DocumentSnapshot,
    Timestamp,
} from "firebase-admin/firestore";
import {
    createDocument,
    getDocuments,
    getDocumentById,
    updateDocument,
    deleteDocument,
} from "../repositories/firestoreRepository";
const COLLECTION = "characters";
// In-memory storage for demo purposes
const characters: Character[] = [];

/**
 * Retrieves all characters from storage
 * @returns Array of all characters
 */
export const getAllCharacter = async (): Promise<Character[]> => {
    return structuredClone(characters);
};

/**
 * Creates a new character
 * @param characterData - The data for the new character (name and type)
 * @returns The created character with generated ID
 */
export const createCharacter = async (characterData: {
    id: number;
    name: string;
    type: string;
    plantOrZombie: string;
    rarity: string;
    element: string;
    level: number;
    mastery: string;
    owned: boolean;
    role: string;
    rating: number;
}): Promise<Character> => {
    // create a new item with a non generated id
    const newCharacter: Character = {
        id: characterData.id,
        name: characterData.name,
        type: characterData.type,
        plantOrZombie: characterData.plantOrZombie,
        rarity: characterData.rarity,
        element: characterData.element,
        level: characterData.level,
        mastery: characterData.mastery,
        owned: characterData.owned,
        role: characterData.role,
        rating: characterData.rating,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    characters.push(newCharacter);

    return structuredClone(newCharacter);
};

/**
 * Updates (replaces) an existing character
 * @param id - The ID of the character to update
 * @param characterData - The fields to updates (name, type, plantOrZombie, rarity, element, level, mastery, owned, role, rating)
 * @returns The updated character
 * @throws Error if character with given ID is not found
 */
export const updateCharacter = async (
    id: number,
    characterData: Pick<Character, "name" | "type" | "plantOrZombie" | "rarity" | "element" | "level" | "mastery" | "owned" | "role" | "rating">
): Promise<Character> => {
    const index: number = characters.findIndex((character: Character) => character.id === id);

    if (index === -1) {
        throw new Error(`Character with ID ${id} not found`);
    }

    characters[index] = {
        ...characters[index],
        ...characterData,
        updatedAt: new Date(),
    };

    return structuredClone(characters[index]);
};

/**
 * Deletes an character from storage
 * @param id - The ID of the character to delete
 * @throws Error if character with given ID is not found
 */
export const deleteCharacters = async (id: number): Promise<void> => {
    const index: number = characters.findIndex((character: Character) => character.id === id);

    if (index === -1) {
        throw new Error(`Character with ID ${id} not found`);
    }

    characters.splice(index, 1);
};

export const getCharacterById = async (id: number): Promise<Character> => {
    const doc: DocumentSnapshot | null = await getDocumentById(COLLECTION, id.toString());

    if (!doc) {
        throw new Error(`Character with ID ${id} not found`);
    }

    const data: DocumentData | undefined = doc.data();
    const Character: Character = {
        ...data,
        id: Number(doc.id),
        createdAt: data?.createdAt instanceof Timestamp
            ? data.createdAt.toDate()
            : data?.createdAt,
    } as unknown as Character;

    return structuredClone(Character);
};