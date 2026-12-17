import { Request, Response, NextFunction } from "express";
import errorHandler from "../src/api/v1/middleware/errorHandler";
import { AuthenticationError, AuthorizationError } from "../src/api/v1/errors/errors";
import { HTTP_STATUS } from "../src/constants/httpConstants";
import { beforeEach, describe, expect, it, jest } from "@jest/globals";

describe("errorHandler middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let nextFunction: jest.Mock;
    let jsonMock: jest.Mock;
    let statusMock: jest.Mock;

    beforeEach(() => {
        jsonMock = jest.fn();
        statusMock = jest.fn().mockReturnValue({ json: jsonMock });
        mockRequest = {};
        mockResponse = {
            status: statusMock as unknown as Response["status"],
        };
        nextFunction = jest.fn();
    });

    it("should handle AuthenticationError with correct status and message", () => {
        // Arrange
        const error = new AuthenticationError("Invalid token", "TOKEN_INVALID");

        // Act
        errorHandler(
            error,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        // Assert
        expect(statusMock).toHaveBeenCalledWith(HTTP_STATUS.UNAUTHORIZED);
        expect(jsonMock).toHaveBeenCalledWith({
            success: false,
            error: {
                message: "Invalid token",
                code: "TOKEN_INVALID",
            },
            timestamp: expect.any(String),
        });
    });

    it("handles AuthorizationError with forbidden status", () => {
        const error = new AuthorizationError(
            "Forbidden: Insufficient role",
            "INSUFFICIENT_ROLE"
        );

        errorHandler(
            error,
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(statusMock).toHaveBeenCalledWith(HTTP_STATUS.FORBIDDEN);
        expect(jsonMock).toHaveBeenCalledWith(
            expect.objectContaining({
                success: false,
                error: expect.objectContaining({
                    message: "Forbidden: Insufficient role",
                    code: "INSUFFICIENT_ROLE",
                }),
            })
        );
    });

    it("handles unexpected errors as internal server errors", () => {
        errorHandler(
            new Error("database unavailable"),
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(statusMock).toHaveBeenCalledWith(HTTP_STATUS.INTERNAL_SERVER_ERROR);
        expect(jsonMock).toHaveBeenCalledWith(
            expect.objectContaining({
                success: false,
                error: expect.objectContaining({
                    message: "An unexpected error occurred",
                    code: "UNKNOWN_ERROR",
                }),
            })
        );
    });
});