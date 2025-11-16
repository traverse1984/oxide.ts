import { test, expect} from "vitest";

import { Option, Some } from "../../src";

test("Creates Some<T> when called with any other value", () => {
    expect(Some(1)).to.be.an("object");
});

test("Can be nested", () => {
    expect(Some(Some(1)).unwrap().unwrap()).to.equal(1);
});

test("Is matched by Option.is", () => {
    expect(Option.is(Some(1))).to.be.true;
});
