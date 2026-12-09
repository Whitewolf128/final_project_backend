import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../src/constants/httpConstants";
import * as characterController from "../src/api/v1/controllers/characterController";
import * as characterService from "../src/api/v1/services/characterService";
import { Character } from "../src/api/v1/models/characterModel"; 
import { jest, describe, beforeEach, it, expect } from "@jest/globals";

jest.mock("../src/api/v1/services/characterService", () => ({
    getAllCharacter: jest.fn(),
    createCharacter: jest.fn(),
    updateCharacter: jest.fn(),
    rateCharacter: jest.fn(),
    deleteCharacters: jest.fn(),
    getCharacterById: jest.fn(),
}));

describe("Character Controller", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    // reusable mocks for any controller tests
    beforeEach(() => {
        jest.clearAllMocks();
        mockReq = { params: {}, body: {} };
        mockRes = {
            status: jest.fn().mockReturnThis() as Response["status"],
            json: jest.fn() as Response["json"],
        };
        mockNext = jest.fn();
    });

    describe("getAllCharacter", () => {
        it("should handle successful operation", async () => {
            const mockCharacters: Character[] = [
                { 
                    id: 1,
                    name: "Test Character",
                    createdAt: new Date(),
                    updatedAt: new Date(),
                } as unknown as Character,
            ];
            (characterService.getAllCharacter as jest.Mock).mockReturnValue(mockCharacters);

            await characterController.getAllCharactersController(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Characters retrieved successfully",
                count: mockCharacters.length,
                data: mockCharacters,
            });
        });
    });

    describe("updateCharacter", () => {
        it("should update a character and return it", async () => {
            const updatedCharacter = {
                id: 42,
                name: "Updated Peashooter",
            } as Character;
            mockReq.params = { id: "42" };
            mockReq.body = { name: "Updated Peashooter" };
            (characterService.updateCharacter as jest.Mock).mockReturnValue(updatedCharacter);

            await characterController.updateCharacterController(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(characterService.updateCharacter).toHaveBeenCalledWith(
                42,
                expect.objectContaining({ name: "Updated Peashooter" })
            );
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Character updated successfully",
                data: updatedCharacter,
            });
        });
    });

    describe("rateCharacter", () => {
        it("persists the selected star rating for the character", async () => {
            const updatedCharacter = {
                id: 42,
                name: "Peashooter",
                rating: 4,
            } as Character;
            mockReq.params = { id: "42" };
            mockReq.body = { rating: 4 };
            (characterService.updateCharacter as jest.Mock).mockReturnValue(updatedCharacter);

            await characterController.rateCharacterController(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(characterService.updateCharacter).toHaveBeenCalledWith(42, {
                rating: 4,
            });
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Character rating updated successfully",
                data: updatedCharacter,
            });
        });
    });

    describe("deleteCharacter", () => {
        it("should delete a character and return success", async () => {
            mockReq.params = { id: "42" };
            (characterService.deleteCharacters as jest.Mock).mockReturnValue(Promise.resolve());

            await characterController.deleteCharacterController(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(characterService.deleteCharacters).toHaveBeenCalledWith(42);
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Character deleted successfully",
            });
        });
    });

    describe("getCharacterById", () => {
        it("should retrieve a character by numeric ID", async () => {
            const character = {
                id: 42,
                name: "Peashooter",
            } as Character;
            mockReq.params = { id: "42" };
            (characterService.getCharacterById as jest.Mock).mockReturnValue(character);

            await characterController.getCharacterByIdController(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(characterService.getCharacterById).toHaveBeenCalledWith(42);
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Character retrieved",
                data: character,
            });
        });

        it("should return 404 when no character is found", async () => {
            mockReq.params = { id: "42" };
            (characterService.getCharacterById as jest.Mock).mockReturnValue(null);

            await characterController.getCharacterByIdController(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.NOT_FOUND);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Character not found",
            });
        });
    });

    describe("createCharacter", () => {
        it("should handle successful creation", async () => {
            const mockBody = {
                name: "Test Character",
            };

            const mockCharacters = {
                id: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
                ...mockBody
            } as unknown as Character;

            mockReq.body = mockBody;
            (characterService.createCharacter as jest.Mock).mockReturnValue(mockCharacters);

            await characterController.createCharacterController(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Character created successfully",
                data: mockCharacters,
            });
        });

    });
});