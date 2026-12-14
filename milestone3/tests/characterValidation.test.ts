import { describe, expect, it } from "@jest/globals";
import { characterSchemas } from "../src/api/v1/validations/characterValidation";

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

describe("character request validation", () => {
    describe("create", () => {
        it("accepts a complete valid character", () => {
            const { error } = characterSchemas.create.body!.validate(validCharacter);

            expect(error).toBeUndefined();
        });

        it("rejects missing required fields, unsupported enums, and out-of-range levels", () => {
            const invalidCharacters: Record<string, unknown>[] = [
                { ...validCharacter, id: undefined },
                { ...validCharacter, type: "Wizard" },
                { ...validCharacter, level: 61 },
            ];

            invalidCharacters.forEach((character) => {
                const { error } = characterSchemas.create.body!.validate(character);
                expect(error).toBeDefined();
            });
        });

        it("reports all invalid fields in a malformed character", () => {
            const invalidCharacter = {
                id: 0,
                name: "Pe",
                type: "Wizard",
                plantOrZombie: "Neither",
                rarity: "Mythic",
                element: "Water",
                level: 61,
                mastery: "Diamond",
                owned: "yes",
                role: "Healer",
                rating: "high",
            };

            const { error } = characterSchemas.create.body!.validate(
                invalidCharacter,
                { abortEarly: false }
            );
            const invalidFields = error?.details.map((detail) => detail.path[0]);

            expect(invalidFields).toEqual(expect.arrayContaining([
                "id",
                "name",
                "type",
                "plantOrZombie",
                "rarity",
                "element",
                "level",
                "mastery",
                "owned",
                "role",
                "rating",
            ]));
        });

        it("rounds ratings to the configured two decimal places", () => {
            const { error, value } = characterSchemas.create.body!.validate({
                ...validCharacter,
                rating: 4.256,
            });

            expect(error).toBeUndefined();
            expect(value.rating).toBe(4.26);
        });
    });

    describe("update", () => {
        it("validates the route ID separately from optional update fields", () => {
            const paramsResult = characterSchemas.update.params!.validate({ id: 1 });
            const bodyResult = characterSchemas.update.body!.validate({ name: "Chomper" });

            expect(paramsResult.error).toBeUndefined();
            expect(bodyResult.error).toBeUndefined();
        });

        it("rejects invalid IDs and invalid supplied update fields", () => {
            const invalidParams = characterSchemas.update.params!.validate({ id: 0 });
            const invalidBody = characterSchemas.update.body!.validate({ level: 61 });

            expect(invalidParams.error).toBeDefined();
            expect(invalidBody.error).toBeDefined();
        });
    });

    describe("rate", () => {
        it("accepts and rounds ratings to two decimal places", () => {
            [0.25, 0.75, 2.5, 4.25, 4.99, 5].forEach((rating) => {
                const { error } = characterSchemas.rate.body!.validate({ rating });
                expect(error).toBeUndefined();
            });

            const { error, value } = characterSchemas.rate.body!.validate({
                rating: 2.256,
            });
            expect(error).toBeUndefined();
            expect(value.rating).toBe(2.26);
        });

        it("rejects ratings outside the supported range", () => {
            [0, 0.24, 5.01].forEach((rating) => {
                const { error } = characterSchemas.rate.body!.validate({ rating });
                expect(error).toBeDefined();
            });
        });
    });
});