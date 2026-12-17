import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as characterService from "../services/characterService";
import { Character } from "../models/characterModel";

/**
 * Manages requests and reponses to retrieve all Items
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
//get all character controller function
export const getAllCharactersController = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const characters: Character[] = await characterService.getAllCharacter();
        res.status(HTTP_STATUS.OK).json({
            message: "Characters retrieved successfully",
            count: characters.length,
            data: characters,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests, reponses, and validation to create an Item
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
// the create character controller function to allow all the properties to pass through.
export const createCharacterController = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const {
            id,
            name,
            type,
            plantOrZombie,
            rarity,
            element,
            level,
            mastery,
            owned,
            role,
            rating,
        } = req.body;

        const newCharacter: Character = await characterService.createCharacter({
            id,
            name,
            type,
            plantOrZombie,
            rarity,
            element,
            level,
            mastery,
            owned,
            role,
            rating,
        });
        res.status(HTTP_STATUS.CREATED).json({
            message: "Character created successfully",
            data: newCharacter,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and reponses to update an Character
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
//Update character controller using a get by id to get specific characters then pass all properties of character
export const updateCharacterController = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // const id: string = req.params.id;
        const id = Number(req.params.id);

        // Extract update fields
        const { name, type, plantOrZombie, rarity, element, level, mastery, owned, role, rating } = req.body;

        // create the update character object with the fields to be updated
        const updatedCharacter: Character = await characterService.updateCharacter(id, {
            name,
            type,
            plantOrZombie,
            rarity,
            element,
            level,
            mastery,
            owned,
            role,
            rating,
        });

        res.status(HTTP_STATUS.OK).json({
            message: "Character updated successfully",
            data: updatedCharacter,
        });
    } catch (error: unknown) {
        next(error);
    }
};

// rate character to allow further rating function to pass the rating property to the index so it could display the given rating and update from the page.
export const rateCharacterController = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id = Number(req.params.id);
        const { rating } = req.body as { rating: number };
        const updatedCharacter = await characterService.updateCharacter(id, {
            rating,
        });

        res.status(HTTP_STATUS.OK).json({
            message: "Character rating updated successfully",
            data: updatedCharacter,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and reponses to delete an Item
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
// delete character controller using a get by id to get specific characters then pass all properties of character so it could remove them.
export const deleteCharacterController = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id: number = Number(req.params.id);

        await characterService.deleteCharacters(id);
        res.status(HTTP_STATUS.OK).json({
            message: "Character deleted successfully",
        });
    } catch (error: unknown) {
        next(error);
    }
};

// get a character by its id controller to allow users to display a specific character by its unique identification.
export const getCharacterByIdController = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id: number = Number(req.params.id);
        const characters = await characterService.getCharacterById(id);
        if (!characters) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Character not found"
            });
            return;
        }
        res.status(HTTP_STATUS.OK).json({
            message: "Character retrieved",
            data: characters
        });
    } catch (error: unknown) {
        next(error);
    }
};