import { test, expect } from "vitest";

import { match, Fn } from "../../src";

const returnTrue = () => true;
const returnFalse = () => false;

const testObj = {};

function matchPrimitive(input: unknown): string {
    return match(input, [
        [1, "number"],
        [testObj, "object"],
        ["test", (val) => `string ${val}`],
        [(val) => val === true, "true"],
        [(val) => (val as number) > 5, (val) => `num ${val}`],
        [Fn(returnTrue), "fn true"],
        [Fn(returnFalse), "fn false"],
        () => "default",
    ]);
}

test("Should match a primitive and return a value", () => {
    expect(matchPrimitive(1)).to.equal("number");
});

test("Should match an exact reference", () => {
    expect(matchPrimitive(testObj)).to.equal("object");
});

test("Should match a primitive and call a function with that value", () => {
    expect(matchPrimitive("test")).to.equal("string test");
});

test("Should match based on a function and return a primitive value", () => {
    expect(matchPrimitive(true)).to.equal("true");
});

test("Should match based on a function and call a function with that value", () => {
    expect(matchPrimitive(10)).to.equal("num 10");
});

test("Should match an an exact funtion", () => {
    expect(matchPrimitive(returnTrue)).to.equal("fn true");
    expect(matchPrimitive(returnFalse)).to.equal("fn false");
});

test("Should return the default value when nothing else matches", () => {
    expect(matchPrimitive("none")).to.equal("default");
});

test("Should call a default function when nothing else matches", () => {
    expect(
        match(null, [
            () => "default", //
        ]),
    ).to.equal("default");
});

test("Should throw if nothing matches and no default is present", () => {
    expect(() =>
        match(2, [
            [1 as any, "one"], //
        ]),
    ).to.throw(/exhausted/);
});

test("Should return the exact function from Fn", () => {
    function returnFunction(input: number): () => boolean {
        return match(input, [
            [1, Fn(returnTrue)], //
            () => returnFalse,
        ]);
    }
    
    expect(returnFunction(1)).to.equal(returnTrue);
    expect(returnFunction(2)).to.equal(returnFalse);
});
