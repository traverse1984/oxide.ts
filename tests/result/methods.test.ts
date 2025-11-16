import { test, expect } from "vitest";

import { Result, Ok, Err, Some } from "../../src";

function AsRes<T>(val: unknown): Result<T, T> {
    return val as Result<T, T>;
}

test("into", () => {
    expect(Ok(1).into()).to.equal(1);
    expect(Err(1).into()).to.equal(undefined);
    expect(Err(1).into(false)).to.equal(false);
    expect(Err(1).into(null)).to.equal(null);
});

test("intoErr", () => {
    expect(Err(1).intoErr()).to.equal(1);
    expect(Ok(1).intoErr()).to.equal(undefined);
    expect(Ok(1).intoErr(false)).to.equal(false);
    expect(Ok(1).intoErr(null)).to.equal(null);
});

test("intoTuple", () => {
    expect(Ok(1).intoTuple()).to.deep.equal([1, null]);
    expect(Err(1).intoTuple()).to.deep.equal([null, 1]);
});

test("inspectOk", () => {
    let didInspect = false;

    Err(1).inspectOk((_) => {
        didInspect = true;
    });
    expect(didInspect).to.be.false;

    Ok(1).inspectOk((_) => {
        didInspect = true;
    });
    expect(didInspect).to.be.true;
});

test("inspectErr", () => {
    let didInspect = false;

    Ok(1).inspectErr((_) => {
        didInspect = true;
    });
    expect(didInspect).to.be.false;

    Err(1).inspectErr((_) => {
        didInspect = true;
    });
    expect(didInspect).to.be.true;
});

test("isLike", () => {
    expect(Ok(1).isLike(Ok(2))).to.be.true;
    expect(Err(1).isLike(Ok(1))).to.be.false;
    expect(Ok(1).isLike(Err(1))).to.be.false;
    expect(Err(1).isLike(Err(2))).to.be.true;
});

test("isOk", () => {
    expect(Ok(1).isOk()).to.be.true;
    expect(Err(1).isOk()).to.be.false;
});

test("isErr", () => {
    expect(Ok(1).isErr()).to.be.false;
    expect(Err(1).isErr()).to.be.true;
});

test("filter", () => {
    const lessThan5 = (x: number) => x < 5;
    expect(Ok(1).filter(lessThan5).isLike(Some(1))).to.be.true;
    expect(Ok(1).filter(lessThan5).unwrap()).to.equal(1);
    expect(Ok(10).filter(lessThan5).isNone()).to.be.true;
    expect(Err(1).filter(lessThan5).isNone()).to.be.true;
});

test("flatten", () => {
    expect(Ok(Ok(1)).flatten().unwrap()).to.equal(1);
    expect(Ok(Err(1)).flatten().unwrapErr()).to.equal(1);
    expect(Err(1).flatten().unwrapErr()).to.equal(1);
});

test("expect", () => {
    expect(Ok(1).expect("test")).to.equal(1);
    expect(() => Err(1).expect("test")).to.throw("test");
});

test("expectErr", () => {
    expect(Err(1).expectErr("test")).to.equal(1);
    expect(() => Ok(1).expectErr("test")).to.throw("test");
});

test("unwrap", () => {
    expect(Ok(1).unwrap()).to.equal(1);
    expect(() => Err(1).unwrap()).to.throw(/unwrap/);
});

test("unwrapErr", () => {
    expect(Err(1).unwrapErr()).to.equal(1);
    expect(() => Ok(1).unwrapErr()).to.throw(/unwrap/);
});

test("unwrapOr", () => {
    expect(Ok(1).unwrapOr(2)).to.equal(1);
    expect(AsRes(Err(1)).unwrapOr(2)).to.equal(2);
});

test("unwrapOrElse", () => {
    expect(Ok(1).unwrapOrElse(() => 2)).to.equal(1);
    expect(AsRes(Err(1)).unwrapOrElse(() => 2)).to.equal(2);
});

test("unwrapUnchecked", () => {
    expect(Ok(1).unwrapUnchecked()).to.equal(1);
    expect(Err(1).unwrapUnchecked()).to.equal(1);
});

test("or", () => {
    expect(Ok(1).or(Ok(2)).unwrap()).to.equal(1);
    expect(AsRes(Err(1)).or(Ok(2)).unwrap()).to.equal(2);
});

test("orElse", () => {
    expect(
        Ok(1)
            .orElse(() => Ok(2))
            .unwrap(),
    ).to.equal(1);
    expect(
        Err(2)
            .orElse((n) => Err(`err ${n}`))
            .unwrapErr(),
    ).to.equal("err 2");
});

test("and", () => {
    expect(AsRes(Ok(1)).and(Err(2)).isErr()).to.be.true;
    expect(Err(1).and(Ok(2)).isErr()).to.be.true;
    expect(Ok(1).and(Ok("two")).unwrap()).to.equal("two");
});

test("andThen", () => {
    expect(
        AsRes(Ok(1))
            .andThen(() => Err(1))
            .isErr(),
    ).to.be.true;
    expect(
        Err(1)
            .andThen(() => Ok(2))
            .isErr(),
    ).to.be.true;
    expect(
        Ok(1)
            .andThen((n) => Ok(`num ${n + 1}`))
            .unwrap(),
    ).to.equal("num 2");
});

test("map", () => {
    expect(
        Ok(1)
            .map((val) => val + 1)
            .unwrap(),
    ).to.equal(2);
    expect(() =>
        Err(1)
            .map((val) => val + 1)
            .unwrap(),
    ).to.throw(/unwrap/);
});

test("mapErr", () => {
    expect(
        Err(1)
            .mapErr((val) => val + 1)
            .unwrapErr(),
    ).to.equal(2);
    expect(() =>
        Ok(1)
            .mapErr((val) => val + 1)
            .unwrapErr(),
    ).to.throw(/unwrap/);
});

test("mapOr", () => {
    expect(Ok(1).mapOr(3, (val) => val + 1)).to.equal(2);
    expect(Err(1).mapOr(3, (val) => val + 1)).to.equal(3);
});

test("mapOrElse", () => {
    expect(
        Ok(1).mapOrElse(
            () => 3,
            (val) => val + 1,
        ),
    ).to.equal(2);
    expect(
        Err(1).mapOrElse(
            (err) => err + 2,
            (val) => val + 1,
        ),
    ).to.equal(3);
});

test("mapOrElse", () => {
    expect(
        Ok(1).mapOrElse(
            () => 3,
            (val) => val + 1,
        ),
    ).to.equal(2);
    expect(
        Err(1).mapOrElse(
            (err) => err + 2,
            (val) => val + 1,
        ),
    ).to.equal(3);
});

test("ok", () => {
    expect(Ok(1).ok().isSome()).to.be.true;
    expect(Ok(1).ok().unwrap()).to.equal(1);
    expect(Err(1).ok().isNone()).to.be.true;
});
