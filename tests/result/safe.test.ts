import { test, expect } from "vitest";

import { Result } from "../../src";

const syncFixture = (throws: any) => {
    if (throws) {
        throw throws;
    } else {
        return "testing";
    }
};

test("Should be Ok when the provided function returns", () => {
    expect(Result.safe(syncFixture, false).unwrap()).to.equal("testing");
});

test("Should be Err when the provided function throws", () => {
    expect(Result.safe(syncFixture, new Error("test_err")).unwrapErr())
        .to.be.instanceof(Error)
        .with.property("message", "test_err");
});

test("Should convert thrown non-errors into Error instances", () => {
    expect(Result.safe(syncFixture, "test_str").unwrapErr())
        .to.be.instanceof(Error)
        .with.property("message", "test_str");
});

const asyncFixture = async (throws: any) => {
    if (throws) {
        throw throws;
    } else {
        return "testing";
    }
};

test("Should be Ok when the provided Promise resolves", async () => {
    expect((await Result.safe(asyncFixture(false))).unwrap()).to.equal("testing");
});

test("Should be Err when the provided Promise rejects", async () => {
    expect((await Result.safe(asyncFixture(new Error("test_err")))).unwrapErr())
        .to.be.instanceof(Error)
        .with.property("message", "test_err");
});

test("Should convert rejected non-errors into Error instances", async () => {
    expect((await Result.safe(asyncFixture("test_str"))).unwrapErr())
        .to.be.instanceof(Error)
        .with.property("message", "test_str");
});
