import express, { Router } from "express";
import * as characterController from "../controllers/characterController";
import { validateRequest } from "../middleware/validate";
import { characterSchemas } from "../validations/characterValidation";

const router: Router = express.Router();

// "/api/v1/items" prefixes all below routes
router.get("/", characterController.getAllCharactersController);
router.post("/", validateRequest(characterSchemas.create), characterController.createCharacterController);
router.put("/:id", validateRequest(characterSchemas.update), characterController.updateCharacterController);
router.delete("/:id", characterController.deleteCharacterController);
router.get("/:id", characterController.getCharacterByIdController);

export default router;