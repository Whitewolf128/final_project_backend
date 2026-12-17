import request, { Response } from "supertest";
import { describe, expect, it, jest } from "@jest/globals";

jest.mock("../config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn(),
        setCustomUserClaims: jest.fn(),
        getUser: jest.fn(),
    },
}));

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
import { uploadCharacterPhoto } from "../src/api/v1/services/uploadService";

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

    it("rejects unsupported image MIME types", async () => {
        const response: Response = await request(app)
            .post("/api/v1/characters/17/photo")
            .attach("file", Buffer.from("hello"), {
                filename: "photo.txt",
                contentType: "text/plain",
            });

        expect(response.status).toBe(400);
        expect(response.body.error).toContain("Only JPEG, PNG, and WebP");
    });

    it("rejects files larger than 5 MB", async () => {
        const response: Response = await request(app)
            .post("/api/v1/characters/17/photo")
            .attach("file", Buffer.alloc(5 * 1024 * 1024 + 1), {
                filename: "large.png",
                contentType: "image/png",
            });

        expect(response.status).toBe(413);
    });

    it("returns the uploaded character on success", async () => {
        jest.mocked(uploadCharacterPhoto).mockResolvedValue({
            id: 17,
            photoUrl: "https://example.com/photo.png",
        } as never);
        const png = Buffer.from([
            0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
        ]);

        const response: Response = await request(app)
            .post("/api/v1/characters/17/photo")
            .attach("file", png, {
                filename: "photo.png",
                contentType: "image/png",
            });

        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Character photo uploaded successfully.");
        expect(uploadCharacterPhoto).toHaveBeenCalledWith(
            17,
            expect.objectContaining({ mimetype: "image/png" })
        );
    });
});