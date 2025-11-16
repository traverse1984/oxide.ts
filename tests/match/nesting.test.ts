import { test ,expect } from "vitest";

import { Option, Result, Some, None, Ok, Err, match } from "../../src";

test("Matches", () => {
    function fixture(val: Result<Option<Result<number, number>>, number>): string {
        return match(val, {
            Ok: {
                Some: {
                    Ok: (n) => `ok ${n}`,
                    Err: (e) => `err b ${e}`,
                },
                None: () => "none",
            },
            Err: (e) => `err a ${e}`,
        });
    }
    
    expect(fixture(Ok(Some(Ok(1))))).to.equal("ok 1");
    expect(fixture(Ok(Some(Err(1))))).to.equal("err b 1");
    expect(fixture(Ok(None))).to.equal("none");
    expect(fixture(Err(1))).to.equal("err a 1");
});

test("Falls back to the closest default", () => {
    function fixture(val: Result<Option<Result<number, string>>, number>): string {
        return match(val, {
            Ok: {
                Some: {
                    Ok: (n) => `ok ${n}`,
                    _: () => "inner default",
                },
            },
            _: () => "default",
        });
    }
    
    expect(fixture(Ok(Some(Ok(1))))).to.equal("ok 1");
    expect(fixture(Ok(Some(Err("_"))))).to.equal("inner default");
    expect(fixture(Ok(None))).to.equal("default");
    expect(fixture(Err(1))).to.equal("default");
});

test("Matches", () => {
    function fixture(val: Result<Option<Result<number, string>>, number>): string {
        return match(val, [
            [Ok(Some(Ok(1))), "ok some ok"],
            [Ok(Some(Err("err"))), "ok some err"],
            [Ok(None), "ok none"],
            [Err(1), "err"],
            () => "default",
        ]);
    }

    expect(fixture(Ok(Some(Ok(1))))).to.equal("ok some ok");
    expect(fixture(Ok(Some(Ok(2))))).to.equal("default");
    expect(fixture(Ok(Some(Err("err"))))).to.equal("ok some err");
    expect(fixture(Ok(Some(Err("nomatch"))))).to.equal("default");
    expect(fixture(Ok(None))).to.equal("ok none");
    expect(fixture(Err(1))).to.equal("err");
    expect(fixture(Err(2))).to.equal("default");
});
