import request, { Response } from "supertest";
import { describe, expect, it, jest } from "@jest/globals";

jest.mock("../src/api/v1/controllers/characterController", () => ({
    getAllCharactersController: jest.fn(),
    createCharacterController: jest.fn(),
    updateCharacterController: jest.fn(),
    rateCharacterController: jest.fn(),
    deleteCharacterController: jest.fn(),
    getCharacterByIdController: jest.fn(),
}));

jest.mock("../src/api/v1/services/uploadService", () => ({
    uploadCharacterPhoto: jest.fn(),
}));

import app from "../src/app";

describe("GET /", () => {
    it("should return Hello World", async () => {
        // create a GET request to the root endpoint
        const response: Response = await request(app).get("/");

        expect(response.status).toBe(200);
        expect(response.text).toBe("Hello World");
    });
});

describe("GET /api/v1/health", () => {
    it("should return server health status", async () => {
        // create GET request to health endpoint
        const response: Response = await request(app).get("/api/v1/health");

        // assert response status OK and health object to have specified properties
        expect(response.status).toBe(200);
        expect(response.body.status).toBe("OK");
        expect(response.body).toHaveProperty("uptime");
        expect(response.body).toHaveProperty("timestamp");
        expect(response.body).toHaveProperty("version");
    });
});

describe("POST /api/v1/characters/:id/photo", () => {
    it("should return 400 when no photo is provided", async () => {
        const response: Response = await request(app)
            .post("/api/v1/characters/17/photo");

        expect(response.status).toBe(400);
        expect(response.body.error).toBe("No photo uploaded.");
    });

    it("should reject an invalid character ID", async () => {
        const response: Response = await request(app)
            .post("/api/v1/characters/not-a-number/photo");

        expect(response.status).toBe(400);
        expect(response.body.error).toContain("Validation error");
    });
});