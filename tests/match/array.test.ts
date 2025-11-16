import { test, expect } from "vitest";

import { match, _ } from "../../src";

function fixture(val: number[]): string {
    return match(val, [
        [[0, _], "0 _"],
        [[1, 2, 3], "1 2 3"],
        [[1], "1"],
        [[2], "2"],
        () => "default",
    ]);
}

test("Should match a single element", () => {
    expect(fixture([1])).to.equal("1");
    expect(fixture([2])).to.equal("2");
    expect(fixture([3])).to.equal("default");
});

test("Should match multiple elements", () => {
    expect(fixture([1, 2, 3])).to.equal("1 2 3");
    expect(fixture([1, 2, 4])).to.equal("1");
});

test("Should require the key be present for _", () => {
    expect(fixture([0])).to.equal("default");
});

test("Should allow any value for _", () => {
    expect(fixture([0, 10])).to.equal("0 _");
});

test("Should not match an object", () => {
    expect(
        match({ "0": 1 } as any, [
            [[1], "match"], //
            () => "default",
        ]),
    ).to.equal("default");
});
