import { test, bench } from 'vitest'

import { Err, Ok, Some } from '../../src';

const ITERATIONS: number = 1_000_000;

test("Nesting", () => {
    bench("Create Some<number>", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = Some(Ok(Err(Ok(Some(Ok(Err(Ok(Some(Ok(Err(Ok(Some(i)))))))))))))
                .unwrap()
                .unwrap()
                .unwrapErr()
                .unwrap()
                .unwrap()
                .unwrap()
                .unwrapErr()
                .unwrap()
                .unwrap()
                .unwrap()
                .unwrapErr()
                .unwrap()
                .unwrap();
        }
    });
});
