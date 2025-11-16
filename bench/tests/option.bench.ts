import { test, bench } from 'vitest'

import { Some } from '../../src';

const ITERATIONS: number = 1_000_000;

test("Option<T>", () => {
    bench("Create Some<number>", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = Some(i);
        }
    });
});
