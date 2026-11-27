
const test = require("node:test");
const assert = require("node:assert/strict");

const { getAvailableStock } = require("./server");

test("returns usable Amoxicillin stock", () => {
    const result = getAvailableStock("Amoxicillin");

    assert.deepEqual(result, {
        medicine: "Amoxicillin",
        available: 15
    });
});

test("finds medication regardless of case", () => {
    const result = getAvailableStock("paracetamol");

    assert.equal(result.available, 100);
});

test("returns zero for missing medication", () => {
    const result = getAvailableStock("Ibuprofen");

    assert.deepEqual(result, {
        medicine: "Ibuprofen",
        available: 0
    });
});
