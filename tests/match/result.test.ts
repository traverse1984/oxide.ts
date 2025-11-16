import { test, expect } from "vitest";

import { Result, Ok, Err, match, _ } from "../../src";

test("Executes the mapped Ok branch", () => {
    function fixture(input: Result<number, string>): string {
        return match(input, {
            Ok: (n) => `ok ${n}`,
            Err: (n) => `err ${n}`,
        });
    }
    
    expect(fixture(Ok(1))).to.equal("ok 1");
});

test("Executes the mapped Err branch", () => {
    function fixture(input: Result<number, string>): string {
        return match(input, {
            Ok: (n) => `ok ${n}`,
            Err: (n) => `err ${n}`,
        });
    }

    expect(fixture(Err("err"))).to.equal("err err");
});

test("Throws when there is no matching branch", () => {
    expect(() =>
        match(Ok(1), {
            Err: () => true, //
        }),
    ).to.throw(/exhausted/);
});

test("Matches the chained branches", () => {
    function fixture(input: Result<number, string>): string {
        return match(input, [
            [Ok(1), "ok 1"],
            [Err("err"), "err err"],
            [Ok(_), "ok default"],
            [Err(_), "err default"],
        ]);
    }

    expect(fixture(Ok(1))).to.equal("ok 1");
    expect(fixture(Ok(2))).to.equal("ok default");
    expect(fixture(Err("err"))).to.equal("err err");
    expect(fixture(Err("nomatch"))).to.equal("err default");
});

test("Should deeply match arrays in chains", () => {
    function fixture(input: Result<number[], string[]>): string {
        return match(input, [
            [Ok([1, 2]), "ok 1 2"],
            [Ok([2, _, 6]), "ok 2 _ 6"],
            [Err(["a", "b"]), "err a b"],
            [Err([_, "c", "d"]), "err _ c d"],
            () => "default",
        ]);
    }

    expect(fixture(Ok([1, 2, 3]))).to.equal("ok 1 2");
    expect(fixture(Ok([2, 4, 6]))).to.equal("ok 2 _ 6");
    expect(fixture(Ok([2, 3, 4]))).to.equal("default");
    expect(fixture(Err(["a", "b", "c"]))).to.equal("err a b");
    expect(fixture(Err(["b", "c", "d"]))).to.equal("err _ c d");
    expect(fixture(Err(["c", "d", "e"]))).to.equal("default");
});

test("Should deeply match objects in chains", () => {
    function fixture(
        input: Result<{ a: number; c?: { d: number } }, { b: number; c?: { d: number } }>,
    ): string {
        return match(input, [
            [Ok({ a: 1 }), "ok a 1"],
            [Err({ b: 1 }), "err b 1"],
            [Ok({ c: { d: 10 } }), "ok cd 10"],
            [Err({ c: { d: 5 } }), "err cd 5"],
            () => "default",
        ]);
    }

    expect(fixture(Ok({ a: 1 }))).to.equal("ok a 1");
    expect(fixture(Ok({ a: 2, c: { d: 5 } }))).to.equal("default");
    expect(fixture(Ok({ a: 2, c: { d: 10 } }))).to.equal("ok cd 10");
    expect(fixture(Err({ b: 1 }))).to.equal("err b 1");
    expect(fixture(Err({ b: 2, c: { d: 10 } }))).to.equal("default");
    expect(fixture(Err({ b: 2, c: { d: 5 } }))).to.equal("err cd 5");
});

test("Matches chained branches based on conditions", () => {
    function fixture(input: Result<number, string>): string {
        return match(input, [
            [Ok(35), "ok 35"],
            [(n) => n.unwrapOr(0) > 30, "ok gt 30"],
            [(n) => n.unwrapOr(10) < 10, "ok lt 10"],
            [Err("err"), "err err"],
            [(str) => str.isErr() && str.unwrapErr().startsWith("a"), "err a"],
            () => "no match",
        ]);
    }

    expect(fixture(Ok(5))).to.equal("ok lt 10");
    expect(fixture(Ok(25))).to.equal("no match");
    expect(fixture(Ok(35))).to.equal("ok 35");
    expect(fixture(Ok(40))).to.equal("ok gt 30");
    expect(fixture(Err("err"))).to.equal("err err");
    expect(fixture(Err("abc"))).to.equal("err a");
    expect(fixture(Err("def"))).to.equal("no match");
});

test("Matches chained branches within mapped branches", () => {
    function fixture(input: Result<number, string>): string {
        return match(input, {
            Ok: [
                [1, "ok 1"], //
                [(n) => n > 10, "ok gt 10"],
                () => "ok default",
            ],
            Err: [["err", "err err"], [(str) => str.startsWith("a"), "err a"], () => "err default"],
        });
    }

    expect(fixture(Ok(1))).to.equal("ok 1");
    expect(fixture(Ok(15))).to.equal("ok gt 10");
    expect(fixture(Ok(5))).to.equal("ok default");
    expect(fixture(Err("err"))).to.equal("err err");
    expect(fixture(Err("abc"))).to.equal("err a");
    expect(fixture(Err("def"))).to.equal("err default");
});

test("Falls back to the default case", () => {
    function fixture(input: Result<number, string>): string {
        return match(input, {
            Ok: [
                [1, "ok 1"],
                [(n) => n > 10, "ok gt 10"],
            ],
            Err: [["err", "err err"]],
            _: () => "default",
        });
    }

    expect(fixture(Ok(1))).to.equal("ok 1");
    expect(fixture(Ok(15))).to.equal("ok gt 10");
    expect(fixture(Err("err"))).to.equal("err err");
    expect(fixture(Ok(5))).to.equal("default");
    expect(fixture(Err("nomatch"))).to.equal("default");
});
