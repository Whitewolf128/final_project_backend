/**
 * Represents an character in the system
 */
export interface Character {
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
    photoUrl?: string;
    createdAt: Date;
    updatedAt: Date;
}