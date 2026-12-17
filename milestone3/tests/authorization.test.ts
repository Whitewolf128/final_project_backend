/// <reference types="jest" />

import { Request, Response, NextFunction } from "express";
import isAuthorized from "../src/api/v1/middleware/authorize";
import { AuthorizationError } from "../src/api/v1/errors/errors";

describe("isAuthorized middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let nextFunction: jest.Mock;

    beforeEach(() => {
        mockRequest = { params: {} };
        mockResponse = { locals: {} };
        nextFunction = jest.fn();
    });

    it("should call next() when user has required role", () => {
        // Arrange
        mockResponse.locals = { uid: "user123", role: "admin" };
        const middleware = isAuthorized({ hasRole: ["admin", "manager"] });

        // Act
        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        // Assert
        expect(nextFunction).toHaveBeenCalledWith(); // Called without error
    });

    it("allows a user to access the same resource by UID", () => {
        mockRequest = { params: { id: "user123" } };
        mockResponse.locals = { uid: "user123", role: "officer" };
        const middleware = isAuthorized({
            hasRole: ["admin"],
            allowSameUser: true,
        });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction).toHaveBeenCalledWith();
    });

    it("returns a role-not-found error", () => {
        mockResponse.locals = { uid: "user123" };
        const middleware = isAuthorized({ hasRole: ["admin"] });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction.mock.calls[0][0]).toBeInstanceOf(AuthorizationError);
        expect(nextFunction.mock.calls[0][0].code).toBe("ROLE_NOT_FOUND");
    });

    it("returns an insufficient-role error", () => {
        mockResponse.locals = { uid: "user123", role: "officer" };
        const middleware = isAuthorized({ hasRole: ["admin", "manager"] });

        middleware(
            mockRequest as Request,
            mockResponse as Response,
            nextFunction
        );

        expect(nextFunction.mock.calls[0][0]).toBeInstanceOf(AuthorizationError);
        expect(nextFunction.mock.calls[0][0].code).toBe("INSUFFICIENT_ROLE");
    });
});