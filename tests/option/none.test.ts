import { expect, test } from "vitest";

import { Option, None } from "../../src";

test("Is an object", () => {
    expect(None).to.be.an("object");
});

test("Is matched by Option.is", () => {
    expect(Option.is(None)).to.be.true;
});

test("Is a single instance", () => {
    expect(None.map(() => 1)).to.equal(None);
});
