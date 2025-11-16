import { test, expect } from "vitest";

import { Result, Ok, Err, Some } from "../../src";

test("Should create an iterator from Ok", () => {
    const iter = Ok([1, 2])[Symbol.iterator]();
    expect(iter.next()).to.eql({ value: 1, done: false });
    expect(iter.next()).to.eql({ value: 2, done: false });
    expect(iter.next()).to.eql({ value: undefined, done: true });
});

test("Should create an empty iterator from Err", () => {
    const err = Err([1, 2]) as Result<number[], number[]>;
    const iter = err[Symbol.iterator]();
    expect(iter.next()).to.eql({ value: undefined, done: true });
});

test("Should create an iterator from nested monads", () => {
    const iter = Ok(Some(Ok([1, 2])))[Symbol.iterator]();
    expect(iter.next()).to.eql({ value: 1, done: false });
    expect(iter.next()).to.eql({ value: 2, done: false });
    expect(iter.next()).to.eql({ value: undefined, done: true });

    const err = Err([1, 2]) as Result<number[], number[]>;
    const errIter = Ok(Some(err))[Symbol.iterator]();
    expect(errIter.next()).to.eql({ value: undefined, done: true });
});

test("Should throw if the contained value is not iterable", () => {
    expect(() => Ok(1)[Symbol.iterator]()).to.throw(/not a function/);
});
