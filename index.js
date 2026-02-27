"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calculator_1 = require("./src/calculator");
const calculator = new calculator_1.Calculator();
function calculateAndPrint(scenarioName, order) {
    console.log("scenarioName => ", scenarioName);
    console.log(`Customer Member => ${order.isMember ? "YES" : "NO"}`);
    // Calculate
    const bill = calculator.calculateBill(order);
    // Print details
    order.items.forEach((item) => {
        console.log(`${item.quantity}x ${item.itemId}`);
    });
    console.log(`Subtotal:         ${bill.subTotal.toFixed(2)} THB`);
    if (bill.bundleDiscount > 0) {
        console.log(`Bundle Discount => -${bill.bundleDiscount.toFixed(2)} THB (5% on pairs)`);
    }
    if (bill.memberDiscount > 0) {
        console.log(`Member Discount => -${bill.memberDiscount.toFixed(2)} THB (10%)`);
    }
    console.log(`------------------------------`);
    console.log(`FINAL TOTAL:      ${bill.finalTotal.toFixed(2)} THB`);
}
// --- Test Scenarios ---
// 1. Basic Order: 1 Red, 1 Green
calculateAndPrint("Scenario 1: Simple Order", {
    items: [
        { itemId: "Red", quantity: 1 },
        { itemId: "Green", quantity: 1 },
    ],
    isMember: false,
});
// 2. Bundle Discount: 2 Pink sets (Eligible for 5%)
// Pink = 80. 2x = 160. 5% of 160 = 8. Total 152.
calculateAndPrint("Scenario 2: Double Pink Set", {
    items: [{ itemId: "Pink", quantity: 2 }],
    isMember: false,
});
// 3. Member Discount + Bundle Discount
// 2 Green (eligible) + 1 Blue (not eligible)
// Green 40*2 = 80. Bundle disc 5% = 4. Subtotal for Green = 76.
// Blue 30.
// Total before member: 76 + 30 = 106.
// Member disc 10%: 10.6
// Final: 95.4
calculateAndPrint("Scenario 3: Member + Double Green", {
    items: [
        { itemId: "Green", quantity: 2 },
        { itemId: "Blue", quantity: 1 },
    ],
    isMember: true,
});
