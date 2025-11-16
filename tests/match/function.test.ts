import { test, expect } from "vitest";

import { Option, Some, match, Fn } from "../../src";

function createWatchFn(returns: string): { (): string; wasCalled(): boolean } {
    let called = false;
    const fn = () => {
        called = true;
        return returns;
    };

    fn.wasCalled = () => called;
    return fn;
}

const first = createWatchFn("first");
const second = createWatchFn("second");

function fixture(input: Option<() => string>): string {
    return match(input, [
        [Some(Fn(first)), "match-first"],
        [Some(Fn(second)), "match-second"],
        () => "default",
    ]);
}

test("Matches", () => {
    expect(fixture(Some(first))).to.equal("match-first");
    expect(first.wasCalled()).to.be.false;
    expect(fixture(Some(() => "none"))).to.equal("default");
});

test("Does not call functions within Monads", () => {
    expect(fixture(Some(second))).to.equal("match-second");
    expect(second.wasCalled()).to.be.false;
});

test("Does not call functions nested within monads", () => {
    const nested = createWatchFn("nested");
    expect(
        match(Some({ a: [1] }), [[Some({ a: [nested as any] }), "fail"], () => "default"]),
    ).to.equal("default");
    expect(nested.wasCalled()).to.be.false;
});

test("Returns the wrapped function if the default branch is Fn", () => {
    expect(
        match(first, [
            Fn(() => "default"), // default branch
        ])(),
    ).to.equal("default");
});

test("Throws if the wrapped Fn is called", () => {
    expect(Fn(() => 1)).to.throw(/wrapped function called/);
});
