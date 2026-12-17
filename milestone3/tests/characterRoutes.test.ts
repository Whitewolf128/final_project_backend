import request from "supertest";
import type { Request, Response } from "express";
import app from "../src/app";
import * as characterController from "../src/api/v1/controllers/characterController";
import { HTTP_STATUS } from "../src/constants/httpConstants";
import { jest, describe, afterEach, it, expect } from "@jest/globals";
jest.mock("../config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn(),
    },
}));
jest.mock("../src/api/v1/middleware/authenticate", () => ({
    __esModule: true,
    default: jest.fn((_req: Request, _res: Response, next: () => void) => next()),
}));
jest.mock("../src/api/v1/middleware/authorize", () => ({
    __esModule: true,
    default: jest.fn(() => (
        _req: Request,
        _res: Response,
        next: () => void
    ) => next()),
}));
jest.mock("../src/api/v1/controllers/characterController", () => ({
    getAllCharactersController: jest.fn((_req: Request, res: Response) => res.status(HTTP_STATUS.OK).send()),
    createCharacterController: jest.fn((_req: Request, res: Response) => res.status(HTTP_STATUS.CREATED).send()),
    updateCharacterController: jest.fn((_req: Request, res: Response) => res.status(HTTP_STATUS.OK).send()),
    rateCharacterController: jest.fn((_req: Request, res: Response) => res.status(HTTP_STATUS.OK).send()),
    deleteCharacterController: jest.fn((_req: Request, res: Response) => res.status(HTTP_STATUS.OK).send()),
    getCharacterByIdController: jest.fn((_req: Request, res: Response) => res.status(HTTP_STATUS.OK).send()),
}));
jest.mock("../src/api/v1/services/uploadService", () => ({
    uploadCharacterPhoto: jest.fn(),
}));

const validCharacter = {
    id: 1,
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

describe("Character Routes", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/characters/", () => {
        it("should call getAllcharacters controller", async () => {
            await request(app).get("/api/v1/characters/");
            expect(characterController.getAllCharactersController).toHaveBeenCalled();
        });
    });

    describe("GET /api/v1/characters/:id", () => {
        it("should call getCharacterById controller", async () => {
            await request(app).get("/api/v1/characters/1");

            expect(characterController.getCharacterByIdController).toHaveBeenCalled();
        });
    });

    describe("POST /api/v1/characters/", () => {
        it("should call createCharacter controller with valid data", async () => {
            await request(app).post("/api/v1/characters/").send(validCharacter);
            expect(characterController.createCharacterController).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/characters/:id", () => {
        it("should call updateCharacter controller with valid data", async () => {
            const mockCharacters = {
                name: "Updated Character",
            }; 

            await request(app).put("/api/v1/characters/1").send(mockCharacters);
            expect(characterController.updateCharacterController).toHaveBeenCalled();
        });
    });

    describe("PATCH /api/v1/characters/:id/rating", () => {
        it("should call rateCharacter controller with a valid five-star rating", async () => {
            await request(app)
                .patch("/api/v1/characters/1/rating")
                .send({ rating: 5 })
                .expect(HTTP_STATUS.OK);

            expect(characterController.rateCharacterController).toHaveBeenCalled();
        });

        it("should reject a rating outside the one-to-five star range", async () => {
            await request(app)
                .patch("/api/v1/characters/1/rating")
                .send({ rating: 6 })
                .expect(HTTP_STATUS.BAD_REQUEST);

            expect(characterController.rateCharacterController).not.toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/characters/:id", () => {
        it("should call deleteCharacter controller with valid data", async () => {
            await request(app).delete("/api/v1/characters/testId");
            expect(characterController.deleteCharacterController).toHaveBeenCalled();
        });
    });
})