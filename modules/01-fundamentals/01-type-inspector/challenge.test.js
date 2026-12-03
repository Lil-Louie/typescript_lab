import { test } from "node:test";
import assert from "node:assert/strict";

import {
    identifyType,
    isPrimitive,
    countTypes
} from "./challenge.js";

test("01A: identifies basic primitive types", () => {
    assert.equal(identifyType(42), "number");
    assert.equal(identifyType("hello"), "string");
    assert.equal(identifyType(true), "boolean");
    assert.equal(identifyType(undefined), "undefined");
});

test("01B: identifies special types", () => {
    assert.equal(identifyType(null), "null");
    assert.equal(identifyType([]), "array");
    assert.equal(identifyType({}), "object");
    assert.equal(identifyType(() => {}), "function");
});

test("01C: identifies additional primitive types", () => {
    assert.equal(identifyType(123n), "bigint");
    assert.equal(identifyType(Symbol("x")), "symbol");
    assert.equal(identifyType(NaN), "number");
    assert.equal(identifyType(Infinity), "number");
});

test("01D: recognizes primitive values", () => {
    const values = [
        42,
        "hello",
        true,
        false,
        null,
        undefined,
        123n,
        Symbol("x"),
        NaN
    ];

    for (const value of values) {
        assert.equal(isPrimitive(value), true);
    }
});

test("01E: recognizes non-primitive values", () => {
    assert.equal(isPrimitive({}), false);
    assert.equal(isPrimitive([]), false);
    assert.equal(isPrimitive(() => {}), false);
    assert.equal(isPrimitive(new Date()), false);
    assert.equal(isPrimitive(new Number(42)), false);
});

test("01F: counts multiple types", () => {
    assert.deepEqual(
        countTypes([1, 2, "hello", true, null, []]),
        {
            number: 2,
            string: 1,
            boolean: 1,
            null: 1,
            array: 1
        }
    );
});

test("01G: counts repeated types", () => {
    assert.deepEqual(
        countTypes([1, 2, 3, "a", "b"]),
        {
            number: 3,
            string: 2
        }
    );
});

test("01H: handles empty input", () => {
    assert.deepEqual(countTypes([]), {});
});

test("01I: counts special values", () => {
    assert.deepEqual(
        countTypes([NaN, undefined, {}, [], () => {}]),
        {
            number: 1,
            undefined: 1,
            object: 1,
            array: 1,
            function: 1
        }
    );
});