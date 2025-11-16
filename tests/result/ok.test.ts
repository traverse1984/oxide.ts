import { test, expect } from "vitest";

import { Result, Ok } from "../../src";

test("Creates Ok<T> when called with any other value", () => {
    expect(Ok(1)).to.be.an("object");
});

test("Can be nested with Ok.from", () => {
    expect(Ok(Ok(1)).unwrap().unwrap()).to.equal(1);
});

test("Is matched by Result.is", () => {
    expect(Result.is(Ok(1))).to.be.true;
});
