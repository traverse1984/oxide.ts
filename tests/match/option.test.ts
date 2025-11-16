import { test, expect } from "vitest";

import { Option, Some, None, match, _ } from "../../src";

test("Executes the mapped Some branch", () => {
    function fixture(val: Option<number>): string {
        return match(val, {
            Some: (n) => `some ${n}`,
            None: () => "none",
        });
    }
    
    expect(fixture(Some(1))).to.equal("some 1");
});

test("Executes the mapped None branch", () => {
    function fixture(val: Option<number>): string {
        return match(val, {
            Some: (n) => `some ${n}`,
            None: () => "none",
        });
    }
    
    expect(fixture(None)).to.equal("none");
});

test("Throws when there is no match", () => {
    expect(() =>
        match(Some(1), {
            None: () => true, //
        }),
    ).to.throw(/exhausted/);
});

test("Matches the chained branches", () => {
    function fixture(val: Option<number>): string {
        return match(val, [
            [Some(1), "some 1"],
            [Some(_), "some default"],
            [None, "none"],
        ]);
    }

    expect(fixture(Some(1))).to.equal("some 1");
    expect(fixture(Some(2))).to.equal("some default");
});

test("Deeply matches arrays within chains", () => {
    function fixture(input: Option<number[]>): string {
        return match(input, [[Some([1, 2]), "1 2"], [Some([2, _, 6]), "2 _ 6"], () => "default"]);
    }

    expect(fixture(Some([1, 2, 3]))).to.equal("1 2");
    expect(fixture(Some([2, 4, 6]))).to.equal("2 _ 6");
    expect(fixture(Some([2, 3, 4]))).to.equal("default");
});

test("Deeply matches objects within chains", () => {
    function fixture(input: Option<{ a: number; c?: { d: number } }>): string {
        return match(input, [
            [Some({ a: 1 }), "a 1"],
            [Some({ c: { d: 10 } }), "cd 10"],
            () => "default",
        ]);
    }

    expect(fixture(Some({ a: 1 }))).to.equal("a 1");
    expect(fixture(Some({ a: 2 }))).to.equal("default");
    expect(fixture(Some({ a: 2, c: { d: 10 } }))).to.equal("cd 10");
});

test("Matches the chained branches based on conditions", () => {
    function fixture(input: Option<number>): string {
        return match(input, [
            [Some(35), "35"],
            [(n) => n.unwrapOr(0) > 30, "gt 30"],
            [(n) => n.unwrapOr(20) < 20, "lt 20"],
            () => "no match",
        ]);
    }

    expect(fixture(Some(5))).to.equal("lt 20");
    expect(fixture(Some(25))).to.equal("no match");
    expect(fixture(Some(35))).to.equal("35");
    expect(fixture(Some(40))).to.equal("gt 30");
    expect(fixture(None)).to.equal("no match");
});

test("Matches chained branches within mapped branches", () => {
    function fixture(input: Option<number>): string {
        return match(input, {
            Some: [[1, "some 1"], [(n) => n > 10, "some gt 10"], () => "some default"],
            None: () => "none",
        });
    }

    expect(fixture(Some(1))).to.equal("some 1");
    expect(fixture(Some(14))).to.equal("some gt 10");
    expect(fixture(Some(5))).to.equal("some default");
    expect(fixture(None)).to.equal("none");
});

test("Falls back to the default case", () => {
    function fixture(input: Option<number>): string {
        return match(input, {
            Some: [
                [1, "some 1"],
                [(n) => n > 10, "some gt 10"],
            ],
            _: () => "default",
        });
    }

    expect(fixture(Some(1))).to.equal("some 1");
    expect(fixture(Some(15))).to.equal("some gt 10");
    expect(fixture(Some(5))).to.equal("default");
    expect(fixture(None)).to.equal("default");
});
