import { test, expect } from "vitest";

import { match, _, Default, Some } from "../../src";

test("Default and _ are the same", () => {
    expect(_).to.equal(Default);
});

test("Default type throws the exhausted error", () => {
    expect(() => _()).to.throw(/exhausted/);
});

test("Mapped matching without a pattern throws exhausted", () => {
    expect(() => match(Some(1), {})).to.throw(/exhausted/);
});

test("Chained matching without a pattern throws exhausted", () => {
    expect(() => match("never", [])).to.throw(/exhausted/);
});

test("Throws when trying to use mapped matching on a non-monad", () => {
    expect(
        () => match("never", { _: () => true } as any), //
    ).to.throw(/invalid pattern/);
});

test("Throws when the pattern is not object-like", () => {
    expect(
        () => match(true as any, null as any), //
    ).to.throw(/invalid pattern/);
});
