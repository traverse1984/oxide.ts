import { test, bench } from 'vitest'

import { match, Ok, Result, Option, Some } from '../../src';

const ITERATIONS: number = 1_000_000;

test("match-num", () => {
    bench("inline", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = match(i, [
                [50, "50"],
                [100, "100"],
                [100000, "100000"],
                [(n) => n > 50000, ">500"],
                () => "default",
            ]);
        }
    });

    bench("compiled", () => {
        const matchFn = match.compile([
            [50, "50"],
            [100, "100"],
            [100000, "100000"],
            [(n: number) => n > 50000, ">500"],
            () => "default",
        ]);

        for (let i = 0; i < ITERATIONS; i++) {
            const _ = matchFn(i);
        }
    });
});

test("match-monad", () => {
    bench("inline", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = match(Ok(Some(i)), {
                Ok: {
                    Some: [
                        [50, "50"],
                        [100, "100"],
                        [100000, "100000"],
                        [(n) => n < 5000, "<5000"],
                    ],
                },
                _: () => "default",
            });
        }
    });

    bench("compiled", () => {
        const matchFn = match.compile<Result<Option<number>, any>, string>({
            Ok: {
                Some: [
                    [50, "50"],
                    [100, "100"],
                    [100000, "100000"],
                    [(n) => n < 5000, "<5000"],
                ],
            },
            _: () => "default",
        });

        for (let i = 0; i < ITERATIONS; i++) {
            const _ = matchFn(Ok(Some(i)));
        }
    });
});

test("match-object", () => {
    bench("inline", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            match({ i, j: i % 100 }, [
                [{ i: 1 }, "i=1"],
                [{ j: 1 }, "j=1"],
                [{ i: (n) => n < 5000 }, "i<5000"],
                [{ j: (n) => n > 90 }, "j>90"],
                [{ i: (n) => n > 20000, j: (n) => n < 50 }, "i>20k;j<50"],
                () => "default",
            ]);
        }
    });

    bench("compiled", () => {
        const matchFn = match.compile<{ i: number; j: number }, string>([
            [{ i: 1 }, "i=1"],
            [{ j: 1 }, "j=1"],
            [{ i: (n) => n < 5000 }, "i<5000"],
            [{ j: (n) => n > 90 }, "j>90"],
            [{ i: (n) => n > 20000, j: (n) => n < 50 }, "i>20k;j<50"],
            () => "default",
        ]);

        for (let i = 0; i < ITERATIONS; i++) {
            const _ = matchFn({ i, j: i % 100 });
        }
    });
});

test("match-monad-in-object", () => {
    bench("inline", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            match(Some({ i: Option.from(i) }), {
                Some: [
                    [{ i: Some(1) }, "1"],
                    [{ i: Some(10) }, "10"],
                    [{ i: Some(100) }, "100"],
                ],
                _: () => "default",
            });
        }
    });

    bench("compiled", () => {
        const matchFn = match.compile<Option<{ i: Option<number> }>, string>({
            Some: [
                [{ i: Some(1) }, "1"],
                [{ i: Some(10) }, "10"],
                [{ i: Some(100) }, "100"],
            ],
            _: () => "default",
        });

        for (let i = 0; i < ITERATIONS; i++) {
            const _ = matchFn(Some({ i: Option.from(i) }));
        }
    });
});
