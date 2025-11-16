import { test, expect } from "vitest";

import { Ok, Result, Some, Option, Err, None } from "../../src";

test("Should cast falsey values to Err<null>", () => {
    expect(Result.from(NaN).unwrapErr()).to.be.null;
    [false, null, undefined, 0, -0, 0n, ""].forEach((falsey) =>
        expect(Result.from(falsey).unwrapErr()).to.equal(null),
    );
});

test("Should cast Invalid Date to Err<null>", () => {
    expect(Result.from(new Date("never")).unwrapErr()).to.be.null;
});

test("Should cast Error (and subclasses) to Err", () => {
    class TestError extends Error {}
    const errInstance = new Error("test");
    const testErrInstance = new TestError("test");
    expect(Result.from(errInstance).unwrapErr()).to.equal(errInstance);
    expect(Result.from(testErrInstance).unwrapErr()).to.equal(testErrInstance);
});

test("Should cast other values to Ok<T>", () => {
    expect(Result.from("truthy").unwrap()).to.equal("truthy");
});

test("Should be aliased by Result", () => {
    expect(Result(0).unwrapErr()).to.equal(null);
    expect(Result(1).unwrap()).to.equal(1);
});

 test("Should transpose Ok(Some(_)) to Some(Ok(_))", () => {
    const result: Result<Option<number>, number> = Ok(Some(1));

    const transposed: Option<Result<number, number>> = Result.transpose(result);
    expect(Option.is(transposed)).to.be.true;
    expect(transposed.isSome()).to.be.true;

    const unwrapped: Result<number, number> = transposed.unwrap();
    expect(Result.is(unwrapped)).to.be.true;
    expect(unwrapped.unwrap()).to.equal(1);
});

test("Should transpose Err(_) to Some(Err(_))", () => {
    const result: Result<Option<number>, number> = Err(1);

    const transposed: Option<Result<number, number>> = Result.transpose(result);
    expect(Option.is(transposed)).to.be.true;
    expect(transposed.isSome()).to.be.true;

    const unwrapped: Result<number, number> = transposed.unwrap();
    expect(Result.is(unwrapped)).to.be.true;
    expect(unwrapped.unwrapErr()).to.equal(1);
});

test("Should transpose Ok(None) to None", () => {
    const result: Result<Option<number>, number> = Ok(None);

    const transposed: Option<Result<number, number>> = Result.transpose(result);
    expect(Option.is(transposed)).to.be.true;
    expect(transposed.isNone()).to.be.true;
});

test("Should cast undefined, null and NaN to Err<null>", () => {
    expect(Result.nonNull(null).unwrapErr()).to.equal(null);
    expect(Result.nonNull(undefined).unwrapErr()).to.equal(null);
    expect(Result.nonNull(NaN).unwrapErr()).to.equal(null);
});

test("Should cast other values to Ok<T>", () => {
    [false, 0, -0, 0n, "", new Date("never"), new Error("never")].forEach((val) =>
        expect(Result.nonNull(val).unwrap()).to.equal(val),
    );
});

test("Should cast numbers >= 0 to Ok<number>", () => {
    expect(Result.qty(0).unwrap()).to.equal(0);
    expect(Result.qty(1).unwrap()).to.equal(1);
});

test("Should cast numbers < 0 to Err<null>", () => {
    expect(Result.qty(-1).unwrapErr()).to.be.null;
});

test("Should cast non-numbers to Err<null>", () => {
    expect(Result.qty("test" as any).unwrapErr()).to.be.null;
});

test("Should cast NaN, Infinity and -Infinity to Err<null>", () => {
    expect(Result.qty(NaN).unwrapErr()).to.be.null;
    expect(Result.qty(Infinity).unwrapErr()).to.be.null;
    expect(Result.qty(-Infinity).unwrapErr()).to.be.null;
});