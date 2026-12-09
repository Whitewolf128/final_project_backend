import express, { Router } from "express";
import * as characterController from "../controllers/characterController";
import { validateRequest } from "../middleware/validate";
import { characterSchemas } from "../validations/characterValidation";

const router: Router = express.Router();

// "/api/v1/characters" prefixes all below routes

/**
 * @openapi
 * /characters:
 *   get:
 *     summary: Retrieve all characters
 *     tags: [Character]
 *     responses:
 *       '200':
 *         description: Characters retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Character'
 *   post:
 *     summary: Create a character
 *     tags: [Character]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Character'
 *     responses:
 *       '201':
 *         description: Character created successfully
 *       '400':
 *         description: Invalid character data
 */
router.get("/", characterController.getAllCharactersController);
router.post("/", validateRequest(characterSchemas.create), characterController.createCharacterController);

/**
 * @openapi
 * /characters/{id}/rating:
 *   patch:
 *     summary: Set a character's fun rating
 *     tags: [Character]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [rating]
 *             properties:
 *               rating:
 *                 type: number
 *                 minimum: 0.25
 *                 maximum: 5
 *                 multipleOf: 0.01
 *                 description: Number of stars, with up to two decimal places
 *     responses:
 *       '200':
 *         description: Character rating saved
 *       '400':
 *         description: Invalid character ID or rating
 */
router.patch(
    "/:id/rating",
    validateRequest(characterSchemas.rate),
    characterController.rateCharacterController
);

/**
 * @openapi
 * /characters/{id}:
 *   put:
 *     summary: Update a character
 *     tags: [Character]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Character fields to update
 *             properties:
 *               name:
 *                 type: string
 *               type:
 *                 type: string
 *               plantOrZombie:
 *                 type: string
 *               rarity:
 *                 type: string
 *               element:
 *                 type: string
 *               level:
 *                 type: integer
 *               mastery:
 *                 type: string
 *               owned:
 *                 type: boolean
 *               role:
 *                 type: string
 *               rating:
 *                 type: number
 *     responses:
 *       '200':
 *         description: Character updated successfully
 *       '400':
 *         description: Invalid character ID or data
 *   get:
 *     summary: Retrieve a character by ID
 *     tags: [Character]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       '200':
 *         description: Character retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Character'
 *       '404':
 *         description: Character not found
 *   delete:
 *     summary: Delete a character by ID
 *     tags: [Character]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *     responses:
 *       '200':
 *         description: Character deleted successfully
 */
router.put("/:id", validateRequest(characterSchemas.update), characterController.updateCharacterController);
router.delete("/:id", characterController.deleteCharacterController);
router.get("/:id", characterController.getCharacterByIdController);

export default router;
