# Loan EMI Calculator

A responsive React component for estimating a fixed-rate loan's monthly EMI, total interest, and total repayment.

## Features

- Inputs for loan amount, annual interest rate, and tenure in years
- Validation for positive loan amount, 0–100% annual interest, and whole-year tenure from 1–50 years
- Handles a 0% interest rate without division-by-zero errors
- Live estimate updates, INR formatting, and principal/interest breakdown
- Accessible labels, inline validation messages, and mobile-friendly layout

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For principal `P`, monthly interest rate `r` (annual rate divided by 12 and 100), and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When `r = 0`, `EMI = P / n`.

Total interest is `EMI × n − P`. The calculation assumes a fixed annual rate and equal monthly payments; lender fees and other charges are excluded.
