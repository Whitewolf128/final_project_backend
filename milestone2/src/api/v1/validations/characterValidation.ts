import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

/**
 * Status schema organised by request type
 */
export const characterSchemas: Record<string, RequestSchema> = {
    // POST /api/v1/projects - Create new Project
    create: {
        body: Joi.object({
            id: Joi.number().positive().required().min(1).messages({
                "number.empty": "ID cannot be empty",
                "any.required": "ID is required"
            }),
            name: Joi.string().required().min(3).messages({
                "any.required": "name is required",
                "string.empty": "name cannot be empty",
            }),
            type: Joi.string().required().min(3).valid("Peashooter", "Sunflower", "Cactus", "Chomper", "Citron", "Rose", "Kernel Corn"
            , "Torchwood", "Foot Soldier", "Engineer", "Scientist", "All-Star", "Imp", "Super Brainz", "Captain Deadbeard", "Hover Goat-3000").messages({
                "any.required": "type is required",
                "string.empty": "type cannot be empty",
            }),
            plantOrZombie: Joi.string().required().min(5).valid("Plant", "Zombie").messages({
                "any.required": "plantOrZombie is required",
                "string.empty": "plantOrZombie cannot be empty",
            }),
            rarity: Joi.string().required().valid("Common", "Rare", "Super-Rare", "Legendary", "Special").messages({
                "any.required": "rarity is required",
                "string.empty": "rarity cannot be empty",

            }),
            element: Joi.string().required().valid("None", "Toxic", "Fire", "Electric", "Ice").messages({
                "any.required": "element is required",
                "string.empty": "element cannot be empty",
            }),
            level: Joi.number().required().integer().positive().min(1).max(60).messages({
                "any.required": "level is required",
                "number.empty": "level cannot be empty",
            }),
            mastery: Joi.string().required().valid("None", "Bronze", "Silver", "Gold", "Gem", "Master").messages({
                "any.required": "mastery is required",
                "string.empty": "mastery cannot be empty",
            }),
            owned: Joi.boolean().required().messages({
                "any.required": "owned is required",
                "boolean.empty": "owned cannot be empty",
            }),
            role: Joi.string().required().valid("Attack", "Support", "Tank").messages({
                "any.required": "role is required",
                "string.empty": "role cannot be empty",
            }),
            rating: Joi.number().precision(2).required().messages({
                "any.required": "rating is required",
                "number.empty": "rating cannot be empty",
            })
        }),
    },

     update: {
        params: Joi.object({
             id: Joi.number().positive().required().min(1).messages({
                "number.empty": "ID cannot be empty",
                "any.required": "ID is required"
            }),
        }),
        body: Joi.object({
            name: Joi.string().optional().min(3).messages({
                "any.required": "name is required",
                "string.empty": "name cannot be empty",
            }),
            type: Joi.string().optional().min(3).valid("Peashooter", "Sunflower", "Cactus", "Chomper", "Citron", "Rose", "Kernel Corn"
            , "Torchwood", "Foot Soldier", "Engineer", "Scientist", "All-Star", "Imp", "Super Brainz", "Captain Deadbeard", "Hover Goat-3000").messages({
                "any.required": "type is required",
                "string.empty": "type cannot be empty",
            }),
            plantOrZombie: Joi.string().optional().min(5).valid("Plant", "Zombie").messages({
                "any.required": "plantOrZombie is required",
                "string.empty": "plantOrZombie cannot be empty",
            }),
            rarity: Joi.string().optional().valid("Common", "Rare", "Super-Rare", "Legendary", "Special").messages({
                "any.required": "rarity is required",
                "string.empty": "rarity cannot be empty",

            }),
            element: Joi.string().optional().valid("None", "Toxic", "Fire", "Electric", "Ice").messages({
                "any.required": "element is required",
                "string.empty": "element cannot be empty",
            }),
            level: Joi.number().optional().integer().positive().min(1).max(60).messages({
                "any.required": "level is required",
                "number.empty": "level cannot be empty",
            }),
            mastery: Joi.string().optional().valid("None", "Bronze", "Silver", "Gold", "Gem", "Master").messages({
                "any.required": "mastery is required",
                "string.empty": "mastery cannot be empty",
            }),
            owned: Joi.boolean().optional().messages({
                "any.required": "owned is required",
                "boolean.empty": "owned cannot be empty",
            }),
            role: Joi.string().optional().valid("Attack", "Support", "Tank").messages({
                "any.required": "role is required",
                "string.empty": "role cannot be empty",
            }),
            rating: Joi.number().precision(2).optional().messages({
                "any.required": "rating is required",
                "number.empty": "rating cannot be empty",
            })
        }),
    },
};