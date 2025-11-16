import { expect, test } from "vitest";

import { Err, None, Ok, Option, Result, Some } from "../../src";

test("Should cast falsey values to None", () => {
    [false, null, undefined, NaN, 0, -0, 0n, ""].forEach(
        (falsey) => expect(Option.from(falsey).isNone()).to.be.true,
    );
});

test("Should cast Error (and subclasses) to None", () => {
    class TestError extends Error { }
    expect(Option.from(new Error("test")).isNone()).to.be.true;
    expect(Option.from(new TestError("test")).isNone()).to.be.true;
});

test("Should cast Invalid Date to None", () => {
    expect(Option.from(new Date("never")).isNone()).to.be.true;
});

test("Should cast other values to Some<T>", () => {
    expect(Option.from("truthy").unwrap()).to.equal("truthy");
});

test("Should be aliased by Option", () => {
    expect(Option(0).isNone()).to.be.true;
    expect(Option(1).unwrap()).to.equal(1);
});

// MARK: Transpose

test("Should transpose Some(Ok(_)) to Ok(Some(_))", () => {
    const option: Option<Result<number, number>> = Some(Ok(1));

    const transposed: Result<Option<number>, number> = Option.transpose(option);
    expect(Result.is(transposed)).to.be.true;
    expect(transposed.isOk()).to.be.true;

    const unwrapped: Option<number> = transposed.unwrap();
    expect(Option.is(unwrapped)).to.be.true;
    expect(unwrapped.unwrap()).to.equal(1);
});

test("Should transpose Some(Err(_)) to Err(_)", () => {
    const option: Option<Result<number, number>> = Some(Err(1));

    const transposedSomeErr: Result<Option<number>, number> = Option.transpose(option);
    expect(Result.is(transposedSomeErr)).to.be.true;
    expect(transposedSomeErr.unwrapErr()).to.equal(1);
});

test("Should transpose None to Ok(None)", () => {
    const option: Option<Result<number, number>> = None;

    const transposed: Result<Option<number>, number> = Option.transpose(option);
    expect(Result.is(transposed)).to.be.true;
    expect(transposed.isOk()).to.be.true;

    const unwrapped: Option<number> = transposed.unwrap();
    expect(Option.is(unwrapped)).to.be.true;
    expect(unwrapped.isNone()).to.be.true;
});

test("Should cast undefined, null and NaN to None", () => {
    expect(Option.nonNull(null).isNone()).to.be.true;
    expect(Option.nonNull(undefined).isNone()).to.be.true;
    expect(Option.nonNull(NaN).isNone()).to.be.true;
});

test("Should cast other values to Some<T>", () => {
    [false, 0, -0, 0n, "", new Date("never"), new Error("never")].forEach((val) =>
        expect(Option.nonNull(val).unwrap()).to.equal(val),
    );
});

test("Should cast numbers >= 0 to Some<number>", () => {
    expect(Option.qty(0).unwrap()).to.equal(0);
    expect(Option.qty(1).unwrap()).to.equal(1);
});

test("Should cast numbers < 0 to None", () => {
    expect(Option.qty(-1).isNone()).to.be.true;
});

test("Should cast non-numbers to None", () => {
    expect(Option.qty("test" as any).isNone()).to.be.true;
});

test("Should cast NaN, Infinity and -Infinity to None", () => {
    expect(Option.qty(NaN).isNone()).to.be.true;
    expect(Option.qty(Infinity).isNone()).to.be.true;
    expect(Option.qty(-Infinity).isNone()).to.be.true;
});
