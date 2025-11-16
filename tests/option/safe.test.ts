import { expect, describe, test } from "vitest";

import { Option } from "../../src";

test("function", () => {
    const test = (throws: boolean) => {
        if (throws) {
            throw new Error("test_err");
        } else {
            return "testing";
        }
    };

    describe("Should be Some when the provided function returns", () => {
        expect(Option.safe(test, false).unwrap()).to.equal("testing");
    });

    describe("Should be None when the provided function throws", () => {
        expect(Option.safe(test, true).isNone()).to.be.true;
    });
});

test("promise", () => {
    const test = async (throws: boolean) => {
        if (throws) {
            throw new Error("test_err");
        } else {
            return "testing";
        }
    };

    describe("Should be Ok when the provided Promise resolves", async () => {
        expect((await Option.safe(test(false))).unwrap()).to.equal("testing");
    });

    describe("Should be Err when the provided Promise rejects", async () => {
        expect((await Option.safe(test(true))).isNone()).to.be.true;
    });
});
