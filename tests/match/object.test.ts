import { test, expect } from "vitest";

import { match, _ } from "../../src";

function fixture(val: Record<string, any>): string {
    return match(val, [
        [{ a: 5, b: _, c: 1 }, "a 5 b _ c 1"],
        [{ a: 4, b: { c: 1 } }, "a 4 bc 1"],
        [{ a: 3, b: 1 }, "a 3 b 1"],
        [{ a: 2 }, "a 2"],
        [{ a: 1 }, "a 1"],
        () => "default",
    ]);
}

test("Should match a single key", () => {
    expect(fixture({ a: 1 })).to.equal("a 1");
    expect(fixture({ a: 2 })).to.equal("a 2");
    expect(fixture({ b: 1 })).to.equal("default");
    expect(fixture({ a: 6 })).to.equal("default");
});

test("Should match multiple keys", () => {
    expect(fixture({ a: 3, b: 1 })).to.equal("a 3 b 1");
    expect(fixture({ a: 3, b: 2 })).to.equal("default");
});

test("Should require the key be present for _", () => {
    expect(fixture({ a: 5, c: 1 })).to.equal("default");
});

test("Should allow any value for _", () => {
    expect(fixture({ a: 5, b: 5, c: 1 })).to.equal("a 5 b _ c 1");
});

test("Should match nested structures", () => {
    expect(
        fixture({
            a: 4,
            b: { c: 1 },
        }),
    ).to.equal("a 4 bc 1");
});

test("Does not match an array", () => {
    expect(
        match([1] as any, [
            [{ "0": 1 }, "match"], //
            () => "default",
        ]),
    ).to.equal("default");
});
