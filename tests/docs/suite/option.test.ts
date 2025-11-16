import { test, assert } from "vitest";

import { Option, Some, None } from "../../../src";

test("option-main", () => {
    const users = ["Fry", "Bender"];
    function fetch_user(username: string): Option<string> {
        return users.includes(username) ? Some(username) : None;
    }

    function greet(username: string): string {
        return fetch_user(username)
            .map((user) => `Good news everyone, ${user} is here!`)
            .unwrapOr("Wha?");
    }

    assert.equal(greet("Bender"), "Good news everyone, Bender is here!");
    assert.equal(greet("SuperKing"), "Wha?");
});

test("option-safe-function", () => {
    function mightThrow(throws: boolean) {
        if (throws) {
            throw new Error("Throw");
        }
        return "Hello World";
    }

    {
        const x: Option<string> = Option.safe(mightThrow, true);
        assert.equal(x.isNone(), true);
    }

    {
        const x = Option.safe(() => mightThrow(false));
        assert.equal(x.unwrap(), "Hello World");
    }
});

test("option-safe-promise", async () => {
    async function mightThrow(throws: boolean) {
        if (throws) {
            throw new Error("Throw");
        }
        return "Hello World";
    }

    {
        const x = await Option.safe(mightThrow(true));
        assert.equal(x.isNone(), true);
    }

    {
        const x = await Option.safe(mightThrow(false));
        assert.equal(x.unwrap(), "Hello World");
    }
});

test("option-all", () => {
    function num(val: number): Option<number> {
        return val > 10 ? Some(val) : None;
    }

    {
        const xyz = Option.all(num(20), num(30), num(40));
        const [x, y, z] = xyz.unwrap();
        assert.equal(x, 20);
        assert.equal(y, 30);
        assert.equal(z, 40);
    }

    {
        const x = Option.all(num(20), num(5), num(40));
        assert.equal(x.isNone(), true);
    }
});

test("option-any", () => {
    function num(val: number): Option<number> {
        return val > 10 ? Some(val) : None;
    }

    {
        const x = Option.any(num(5), num(20), num(2));
        assert.equal(x.unwrap(), 20);
    }

    {
        const x = Option.any(num(2), num(5), num(8));
        assert.equal(x.isNone(), true);
    }
});
