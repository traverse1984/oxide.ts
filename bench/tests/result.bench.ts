import { test, bench } from 'vitest'

import { Err, Ok } from '../../src';

const ITERATIONS: number = 1_000_000;

test("Result<T, E>", () => {
    bench("Create Ok<number>", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = Ok(i);
        }
    });

    bench("Create Err<number>", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = Err(i);
        }
    });
});
