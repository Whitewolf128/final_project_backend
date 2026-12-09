import express, { Router } from "express";
import * as characterController from "../controllers/characterController";
import { validateRequest } from "../middleware/validate";
import { characterSchemas } from "../validations/characterValidation";

const router: Router = express.Router();

// "/api/v1/characters" prefixes all below routes

router.get("/", characterController.getAllCharactersController);
// API doc 1: GET character endpoint with request parameters
/**
 * @openapi
 * /characters
 *   get:
 *     summary: Retrieve all characters(Admins, officers, managers only)
 *     tags: [Character]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: number
 *         description: Unique ID of the character to retrieve
 *     responses:
 *       '200':
 *         description: Successfully retrieved character details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 character:
 *                   $ref: '#/components/schemas/character'
 *       '401':
 *         description: Unauthorized - Missing or invalid token
 *       '403':
 *         description: Forbidden - Admin access required
 *       '404':
 *         description: character not found
 *       '500':
 *         description: INTERNAL SERVER ERROR
 */
router.post("/", validateRequest(characterSchemas.create), characterController.createCharacterController);
// API doc 2: Post character endpoint with request parameters
/**
 * @openapi
 *  /characters
 *   post:
 *     summary: create a character(Admin, manager, and officer only)
 *     tags: [Character]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: number
 *         description: Unique ID of the character to retrieve
 *          Unique: No Duplicate IDs
 *       responses:
 *       '200':
 *         description: Successfully retrieved character details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 character:
 *                   $ref: '#/components/schemas/character'
 *       '401':
 *         description: Unauthorized - Missing or invalid token
 *       '403':
 *         description: Forbidden - Admin access required
 *       '404':
 *         description: character not found
 *       '500':
 *         description: INTERNAL SERVER ERROR
 */
router.put("/:id", validateRequest(characterSchemas.update), characterController.updateCharacterController);
router.patch(
    "/:id/rating",
    validateRequest(characterSchemas.rate),
    characterController.rateCharacterController
);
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
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 description: Number of stars
 *     responses:
 *       '200':
 *         description: Character rating saved
 *       '400':
 *         description: Invalid character ID or rating
 */
// API doc 3: PUT character endpoint with request parameters
/**
 * @openapi
 * /character/:id:
 *   update:
 *     summary: update a character by ID (Admin, manager, and officer only)
 *     tags: [Character]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: number
 *         description: Unique ID of the character to retrieve
 *     responses:
 *       '200':
 *         description: Successfully retrieved character details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 character:
 *                   $ref: '#/components/schemas/character'
 *       '401':
 *         description: Unauthorized - Missing or invalid token
 *       '403':
 *         description: Forbidden - Admin access required
 *       '404':
 *         description: character not found
 */
router.delete("/:id", characterController.deleteCharacterController);
/**
 * @openapi
 * /character/:id:
 *   delete:
 *     summary: delete a character by ID (Admin, manager, and officer only)
 *     tags: [Character]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: number
 *         description: Unique ID of the character to retrieve
 *     responses:
 *       '200':
 *         description: Successfully retrieved character details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 character:
 *                   $ref: '#/components/schemas/character'
 *       '401':
 *         description: Unauthorized - Missing or invalid token
 *       '403':
 *         description: Forbidden - Admin access required
 *       '404':
 *         description: character not found
 */
router.get("/:id", characterController.getCharacterByIdController);
/**
 * @openapi
 * /character/:id:
 *   get:
 *     summary: Retrieve a character by ID (Admin, manager, and officer only)
 *     tags: [Character]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: number
 *         description: Unique ID of the character to retrieve
 *     responses:
 *       '200':
 *         description: Successfully retrieved character details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 character:
 *                   $ref: '#/components/schemas/character'
 *       '401':
 *         description: Unauthorized - Missing or invalid token
 *       '403':
 *         description: Forbidden - Admin access required
 *       '404':
 *         description: character not found
 */
export default router;