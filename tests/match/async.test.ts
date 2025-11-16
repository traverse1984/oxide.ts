import { test, expect } from "vitest";

import { Option, Result, Some, None, Ok, Err, match } from "../../src";

function simpleFixture(val: Option<Result<string, number>>): Promise<string> {
    return match(val, {
        Some: {
            Ok: async (str) => `ok ${str}`,
            Err: async (num) => `err ${num}`,
        },
        _: async () => "none",
    });
}

test("Matches Ok within Some", async () => {
    expect(await simpleFixture(Some(Ok("test")))).to.equal("ok test");
});

test("Matches Err within Some", async () => {
    expect(await simpleFixture(Some(Err(1)))).to.equal("err 1");
});

test("Matches None", async () => {
    expect(await simpleFixture(None)).to.equal("none");
});

function chainedFixture(val: Option<Result<string, number>>): Promise<string> {
    return match(val, [
        [Some(Ok("test")), async () => `some ok`],
        [Some(Err(1)), async () => `some err`],
        [None, async () => "none"],
        async () => "no match",
    ]);
}

test("Matches Ok within Some", async () => {
    expect(await chainedFixture(Some(Ok("test")))).to.equal("some ok");
});

test("Matches Err within Some", async () => {
    expect(await chainedFixture(Some(Err(1)))).to.equal("some err");
});

test("Matches None", async () => {
    expect(await chainedFixture(None)).to.equal("none");
});

test("Returns the default when there is no match", async () => {
    expect(await chainedFixture(Some(Ok("no match")))).to.equal("no match");
});
