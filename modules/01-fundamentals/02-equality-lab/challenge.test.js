import { test } from "node:test";
import assert from "node:assert/strict";

import {
    compareValues,
    classifyTruthiness,
    safeNumber,
    containsStrict,
    containsSameValueZero
} from "./challenge.js";

// TASK A

test("02A: compares values of different types", () => {
    assert.deepEqual(compareValues(5, "5"), {
        loose: true,
        strict: false,
        sameValue: false
    });
});

test("02B: compares NaN", () => {
    assert.deepEqual(compareValues(NaN, NaN), {
        loose: false,
        strict: false,
        sameValue: true
    });
});

test("02C: compares signed zero", () => {
    assert.deepEqual(compareValues(0, -0), {
        loose: true,
        strict: true,
        sameValue: false
    });
});

test("02D: compares null and undefined", () => {
    assert.deepEqual(compareValues(null, undefined), {
        loose: true,
        strict: false,
        sameValue: false
    });
});

test("02E: compares object identities", () => {
    const obj = {};

    assert.deepEqual(compareValues(obj, obj), {
        loose: true,
        strict: true,
        sameValue: true
    });

    assert.deepEqual(compareValues({}, {}), {
        loose: false,
        strict: false,
        sameValue: false
    });
});

// TASK B

test("02F: classifies truthy and falsy values", () => {
    assert.deepEqual(
        classifyTruthiness([0, 1, "", "hello", null, []]),
        {
            truthy: [1, "hello", []],
            falsy: [0, "", null]
        }
    );
});

test("02G: recognizes falsy primitives", () => {
    const values = [
        false, 0, -0, 0n, "",
        null, undefined, NaN
    ];

    assert.deepEqual(classifyTruthiness(values), {
        truthy: [],
        falsy: values
    });
});

test("02H: recognizes truthy edge cases", () => {
    const values = [
        [], {}, "0", "false",
        Infinity, -1, () => {}
    ];

    assert.deepEqual(classifyTruthiness(values), {
        truthy: values,
        falsy: []
    });
});

test("02I: handles empty input", () => {
    assert.deepEqual(classifyTruthiness([]), {
        truthy: [],
        falsy: []
    });
});

// TASK C

test("02J: accepts finite numbers", () => {
    assert.equal(safeNumber(42), 42);
    assert.equal(safeNumber(0), 0);
    assert.equal(safeNumber(-10), -10);
    assert.equal(safeNumber(3.14), 3.14);
});

test("02K: converts numeric strings", () => {
    assert.equal(safeNumber("42"), 42);
    assert.equal(safeNumber("3.14"), 3.14);
    assert.equal(safeNumber("-10"), -10);
    assert.equal(safeNumber(" 42 "), 42);
    assert.equal(safeNumber("0"), 0);
    assert.equal(safeNumber("1e3"), 1000);
    assert.equal(safeNumber("0x10"), 16);
});

test("02L: rejects invalid strings", () => {
    assert.equal(safeNumber(""), null);
    assert.equal(safeNumber("   "), null);
    assert.equal(safeNumber("hello"), null);
    assert.equal(safeNumber("42px"), null);
    assert.equal(safeNumber("Infinity"), null);
});

test("02M: rejects unsupported types", () => {
    const values = [
        true, false, null, undefined,
        [], {}, 42n, Symbol("id"),
        new Number(42)
    ];

    for (const value of values) {
        assert.equal(safeNumber(value), null);
    }
});

test("02N: rejects non-finite numbers", () => {
    assert.equal(safeNumber(NaN), null);
    assert.equal(safeNumber(Infinity), null);
    assert.equal(safeNumber(-Infinity), null);
});

// TASK D

test("02O: finds strict matches", () => {
    assert.equal(containsStrict([1, 2, 3], 2), true);
    assert.equal(containsStrict([1, 2, 3], "2"), false);
    assert.equal(containsStrict([], 1), false);
});

test("02P: handles strict numeric edge cases", () => {
    assert.equal(containsStrict([NaN], NaN), false);
    assert.equal(containsStrict([0], -0), true);
});

test("02Q: compares object references", () => {
    const obj = { id: 1 };

    assert.equal(containsStrict([obj], obj), true);
    assert.equal(containsStrict([obj], { id: 1 }), false);
});

// TASK E

test("02R: finds SameValueZero matches", () => {
    assert.equal(
        containsSameValueZero([1, 2, 3], 2),
        true
    );

    assert.equal(
        containsSameValueZero([1, 2, 3], "2"),
        false
    );
});

test("02S: handles SameValueZero numeric edge cases", () => {
    assert.equal(
        containsSameValueZero([NaN], NaN),
        true
    );

    assert.equal(
        containsSameValueZero([0], -0),
        true
    );
});

test("02T: compares object identities", () => {
    const obj = {};

    assert.equal(
        containsSameValueZero([obj], obj),
        true
    );

    assert.equal(
        containsSameValueZero([{}], {}),
        false
    );
});

test("02U: handles empty input", () => {
    assert.equal(
        containsSameValueZero([], NaN),
        false
    );
});