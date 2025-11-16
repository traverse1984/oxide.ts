import { expect, test } from "vitest";

import { Option, Some, None } from "../../src";

test("Should return an Ok tuple when all results are Ok", () => {
    expect(Option.any(None, None, Some(1), Some("test_string")).unwrap()).to.equal(1);
});

test("Should return the first Err if any Err is present", () => {
    expect(Option.any(None, None, None).isNone()).to.be.true;
});
