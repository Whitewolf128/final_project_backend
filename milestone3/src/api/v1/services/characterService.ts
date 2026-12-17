// import needed libraries.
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

/**
 * Retrieves all characters from storage
 * @returns Array of all characters
 */
export const getAllCharacter = async (): Promise<Character[]> => {
    const snapshot: QuerySnapshot = await getDocuments(COLLECTION);
    return snapshot.docs.map((doc) => mapCharacter(doc));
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

    await createDocument<Character>(
        COLLECTION,
        newCharacter,
        newCharacter.id.toString(),
    );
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
    characterData: Partial<Pick<Character, "name" | "type" | "plantOrZombie" | "rarity" | "element" | "level" | "mastery" | "owned" | "role" | "rating" | "photoUrl">>
): Promise<Character> => {
    const character = await getCharacterById(id);
    const updatedAt = new Date();
    const updatedCharacter: Character = {
        ...character,
        ...characterData,
        updatedAt,
    };

    await updateDocument<Character>(COLLECTION, id.toString(), {
        ...characterData,
        updatedAt,
    });

    return structuredClone(updatedCharacter);
};

/**
 * Deletes an character from storage
 * @param id - The ID of the character to delete
 * @throws Error if character with given ID is not found
 */
export const deleteCharacters = async (id: number): Promise<void> => {
    await getCharacterById(id);
    await deleteDocument(COLLECTION, id.toString());
};
/**
 * Gets a character from storage using an id
 * @param id - The ID of the character to get
 * @returns the wanted character
 * @throws Error if character with given ID is not found
 */
export const getCharacterById = async (id: number): Promise<Character> => {
    const doc: DocumentSnapshot | null = await getDocumentById(COLLECTION, id.toString());

    if (!doc) {
        throw new Error(`Character with ID ${id} not found`);
    }

    return structuredClone(mapCharacter(doc));
};

const mapCharacter = (doc: DocumentSnapshot): Character => {
    const data: DocumentData | undefined = doc.data();
    if (!data) {
        throw new Error(`Character with ID ${doc.id} has no data`);
    }

    return {
        ...data,
        id: Number(doc.id),
        createdAt: data.createdAt instanceof Timestamp
            ? data.createdAt.toDate()
            : data.createdAt,
        updatedAt: data.updatedAt instanceof Timestamp
            ? data.updatedAt.toDate()
            : data.updatedAt,
    } as Character;
};