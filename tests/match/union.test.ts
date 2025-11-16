import { test, expect } from "vitest";

import { Option, Some, None, Result, Ok, Err, match } from "../../src";

function mappedFixture(val: Option<number> | Result<number, number>): string {
    return match(val, {
        Some: (x) => `some ${x}`,
        Ok: (x) => `ok ${x}`,
        Err: (x) => `err ${x}`,
        None: () => `none`,
    });
}

test("Should match Some", () => {
    expect(mappedFixture(Some(1))).to.equal("some 1");
});

test("Should match Ok", () => {
    expect(mappedFixture(Ok(1))).to.equal("ok 1");
});

test("Should match Err", () => {
    expect(mappedFixture(Err(1))).to.equal("err 1");
});

test("Should match None", () => {
    expect(mappedFixture(None)).to.equal("none");
});

function combinedFixture(val: Option<number> | Result<number, number>): string {
    return match(val, {
        Some: [[1, "some 1"]],
        Ok: [[1, "ok 1"]],
        Err: [[1, "err 1"]],
        None: () => `none`,
        _: () => "default",
    });
}

test("Should match Some", () => {
    expect(combinedFixture(Some(1))).to.equal("some 1");
});

test("Should match Ok", () => {
    expect(combinedFixture(Ok(1))).to.equal("ok 1");
});

test("Should match Err", () => {
    expect(combinedFixture(Err(1))).to.equal("err 1");
});

test("Should match None", () => {
    expect(combinedFixture(None)).to.equal("none");
});

test("Should return the default, otherwise match Some", () => {
    expect(combinedFixture(Some(2))).to.equal("default");
});

test("Should return the default, otherwise match Ok", () => {
    expect(combinedFixture(Ok(2))).to.equal("default");
});

test("Should return the default, otherwise match Err", () => {
    expect(combinedFixture(Err(2))).to.equal("default");
});
