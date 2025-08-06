# 🧮 Solana Calculator Program (Anchor + Bankrun Tests)

This project is a simple **Solana smart contract** built using [Anchor](https://book.anchor-lang.com/) that implements basic arithmetic operations: `add`, `subtract`, `multiply`, and `divide`.

It includes **two test suites**:
- 🧪 `anchor test` (runs on local validator)
- ⚡ `bankrun` test (runs in-memory, super fast)

---

## 📦 Program Overview

The calculator program defines four basic operations:

```rust
pub fn add(a: i64, b: i64) -> Result<()>;
pub fn subtract(a: i64, b: i64) -> Result<()>;
pub fn multiply(a: i64, b: i64) -> Result<()>;
pub fn divide(a: i64, b: i64) -> Result<()>; // includes divide-by-zero check


All results are logged using msg!, and there's no on-chain state mutation — ideal for test demos.

🚀 Run Locally
Prerequisites
Anchor CLI installed

Node.js + Yarn or npm

Solana CLI installed

-Build the program
anchor build
-Run Anchor test
anchor test
-Run Bankrun test
npx ts-mocha -p tsconfig.json -t 1000000 tests/cal.bankrun.ts
Note: Test file contains anchor test commented and bankrun test uncommented.
