import { test, bench } from 'vitest'
import { match } from '../../src';

const ITERATIONS: number = 1_000_000;

test("match", () => {
    bench("native", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = match(i, [[1, "1"], [2, "2"], [3, "3"], [(n) => n < 5000, "<5000"], () => "default"]);
        }
    });
    
    bench("native", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            const _ = match.compile([
                [1, "1"],
                [2, "2"],
                [3, "3"],
                [(n) => n < 5000, "<5000"],
                () => "default",
            ]);
        }
    });
    
    bench("native", () => {
        for (let i = 0; i < ITERATIONS; i++) {
            if (i === 1) {
                const _ = "number 1";
            } else if (i === 2) {
                const _ = "number 2";
            } else if (i === 3) {
                const _ = "number 3";
            } else if (i < 5000) {
                const _ = "<5000";
            } else {
                const _ = "default";
            }
        }
    });
});
