# Calculator Food Store

A simple billing calculator for a food store application, built with TypeScript. This project calculates the final bill amount for customer orders considering specific menu items, bundle discounts, and membership status.

## Features

- **Menu Calculation**: Calculates cost based on item prices.
- **Bundle Discounts**: applies a **5% discount** on pairs of specific items (Green, Pink, Orange).
- **Member Discounts**: applies a **10% discount** on the final amounts for members (applied after bundle discounts).

## Menu Items

| Item ID | Name      | Price (THB) |
| :------ | :-------- | :---------- |
| Red     | Red set   | 50          |
| Green   | Green set | 40          |
| Blue    | Blue set  | 30          |
| Yellow  | Yellow set| 50          |
| Pink    | Pink set  | 80          |
| Purple  | Purple set| 90          |
| Orange  | Orange set| 120         |

## Discount Rules

1.  **Bundle Discount**:
    *   Applicable items: **Green**, **Pink**, **Orange**.
    *   Rule: For every pair (2 items) of the same eligible type, a 5% discount is applied to that pair's price.

2.  **Member Discount**:
    *   If the customer is a member (`isMember: true`), a flat **10% discount** is applied to the remaining total (after any bundle discounts are deducted).

## Project Structure

```
.
├── index.ts           # Entry point with example scenarios
├── src/
│   ├── calculator.ts  # Core logic for bill calculation
│   ├── menu.ts        # Menu data and configuration
│   └── types.ts       # TypeScript interfaces and types
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

*   Node.js installed
*   npm or yarn

### Installation

1.  Clone the repository or download the source code.
2.  Install dependencies:

    ```bash
    npm install
    ```

### Running the Application

This project uses `ts-node` to execute the TypeScript code directly.

To run the example scenarios in `index.ts`:

```bash
npx ts-node index.ts
```

## Usage Example

```typescript
import { Calculator } from "./src/calculator";

const calculator = new Calculator();

const order = {
  items: [
    { itemId: "Red", quantity: 1 },
    { itemId: "Pink", quantity: 2 } // Eligible for bundle discount
  ],
  isMember: true // Eligible for member discount
};

const bill = calculator.calculateBill(order);
console.log(bill);
```
