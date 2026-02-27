import { Order, Bill } from "./types";
import { MENU, BUNDLE_ELIGIBLE_ITEMS } from "./menu";

export class Calculator {
  public calculateBill(order: Order): Bill {
    let subTotal = 0;
    let bundleDiscount = 0;

    // 1. Calculate Base Totals and Item-Specific Discounts
    for (const item of order.items) {
      const product = MENU[item.itemId];
      if (!product) {
        throw new Error(`Invalid item ID: ${item.itemId}`);
      }

      // Add to basic subtotal
      subTotal += product.price * item.quantity;

      // Apply Bundle Logic (5% off for pairs of Green, Pink, Orange)
      if (BUNDLE_ELIGIBLE_ITEMS.has(item.itemId)) {
        const pairs = Math.floor(item.quantity / 2);
        if (pairs > 0) {
          const pairPrice = product.price * 2;
          const discountAmount = pairPrice * 0.05 * pairs;
          bundleDiscount += discountAmount;
        }
      }
    }

    // 2. Calculate Intermediate Total
    const totalAfterBundle = subTotal - bundleDiscount;

    // 3. Apply Member Discount (10% off the remaining total)
    let memberDiscount = 0;
    if (order.isMember) {
      memberDiscount = totalAfterBundle * 0.1;
    }

    // 4. Final Calculation
    const finalTotal = totalAfterBundle - memberDiscount;

    return {
      subTotal,
      bundleDiscount,
      memberDiscount,
      finalTotal,
    };
  }
}
