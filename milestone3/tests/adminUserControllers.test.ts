import { Request, Response, NextFunction } from "express";
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { auth } from "../config/firebaseConfig";
import { setCustomClaims } from "../src/api/v1/controllers/adminController";
import { getUserDetails } from "../src/api/v1/controllers/userController";

jest.mock("../config/firebaseConfig", () => ({
    auth: {
        setCustomUserClaims: jest.fn(),
        getUser: jest.fn(),
    },
}));

describe("admin and user controllers", () => {
    let req: Partial<Request>;
    let res: Partial<Response>;
    let next: jest.Mock;

    beforeEach(() => {
        jest.clearAllMocks();
        req = { body: {}, params: {} };
        res = {
            status: jest.fn().mockReturnThis() as unknown as Response["status"],
            json: jest.fn() as unknown as Response["json"],
        };
        next = jest.fn();
    });

    it("sets custom claims and returns success", async () => {
        req.body = { uid: "user123", claims: { role: "manager" } };
        jest.mocked(auth.setCustomUserClaims).mockResolvedValue();

        await setCustomClaims(
            req as Request,
            res as Response,
            next
        );

        expect(auth.setCustomUserClaims).toHaveBeenCalledWith(
            "user123",
            { role: "manager" }
        );
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            data: {},
            message: "Custom claims set for user: user123",
        });
    });

    it("passes custom-claims failures to next", async () => {
        req.body = { uid: "user123", claims: { role: "manager" } };
        const error = new Error("claims failed");
        jest.mocked(auth.setCustomUserClaims).mockRejectedValue(error);

        await setCustomClaims(
            req as Request,
            res as Response,
            next
        );

        expect(next).toHaveBeenCalledWith(error);
    });

    it("retrieves and returns a Firebase user", async () => {
        req.params = { id: "user123" };
        const user = { uid: "user123", email: "user@example.com" };
        jest.mocked(auth.getUser).mockResolvedValue(user as never);

        await getUserDetails(
            req as Request,
            res as Response,
            next
        );

        expect(auth.getUser).toHaveBeenCalledWith("user123");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            status: "success",
            data: user,
        });
    });

    it("passes get-user failures to next", async () => {
        req.params = { id: "missing" };
        const error = new Error("user not found");
        jest.mocked(auth.getUser).mockRejectedValue(error);

        await getUserDetails(
            req as Request,
            res as Response,
            next
        );

        expect(next).toHaveBeenCalledWith(error);
    });
});
