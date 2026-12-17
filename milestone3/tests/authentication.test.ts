import { Request, Response, NextFunction } from "express";
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import authenticate from "../src/api/v1/middleware/authenticate";
import { auth } from "../config/firebaseConfig";
import { AuthenticationError } from "../src/api/v1/errors/errors";

// Mock Firebase auth
jest.mock("../config/firebaseConfig", () => ({
    auth: {
        verifyIdToken: jest.fn(),
    },
}));

describe("authenticate middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let nextFunction: jest.Mock;

    beforeEach(() => {
        mockRequest = { headers: {} };
        mockResponse = { locals: {} };
        nextFunction = jest.fn();
        jest.clearAllMocks();
    });

    it("should pass AuthenticationError to next() when no token is provided", async () => {
        // Act
        await authenticate(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        // Assert
        expect(nextFunction).toHaveBeenCalledWith(
            expect.any(AuthenticationError)
        );
        const error = nextFunction.mock.calls[0][0] as AuthenticationError;
        expect(error.message).toBe("Unauthorized: No token provided");
        expect(error.code).toBe("TOKEN_NOT_FOUND");
    });

    it("stores a verified Firebase token identity and calls next", async () => {
        mockRequest = { headers: { authorization: "Bearer valid-token" } };
        jest.mocked(auth.verifyIdToken).mockResolvedValue({
            uid: "user123",
            role: "admin",
        } as never);

        await authenticate(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(auth.verifyIdToken).toHaveBeenCalledWith("valid-token");
        expect(mockResponse.locals).toEqual({
            uid: "user123",
            role: "admin",
        });
        expect(nextFunction).toHaveBeenCalledWith();
    });

    it("wraps Firebase token verification failures", async () => {
        mockRequest = { headers: { authorization: "Bearer expired-token" } };
        jest.mocked(auth.verifyIdToken).mockRejectedValue(
            new Error("Token expired")
        );

        await authenticate(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction).toHaveBeenCalledWith(
            expect.objectContaining({
                message: "Unauthorized: Token expired",
                code: "UNKNOWN_ERROR",
            })
        );
    });

    it("rejects an Authorization header that is not Bearer-formatted", async () => {
        mockRequest = { headers: { authorization: "Basic credentials" } };

        await authenticate(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(auth.verifyIdToken).not.toHaveBeenCalled();
        expect(nextFunction.mock.calls[0][0]).toBeInstanceOf(AuthenticationError);
    });
});

