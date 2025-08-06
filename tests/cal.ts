import { Program } from "@coral-xyz/anchor";
import { Cal } from "../target/types/cal";
import IDL from "../target/idl/cal.json" ;
import { expect } from "chai";
import { startAnchor, BankrunProvider } from "anchor-bankrun";
import { PublicKey } from "@solana/web3.js";
import * as anchor from "@coral-xyz/anchor";

describe("calculator (bankrun)", () => {
  let program: Program<Cal>;
  let provider: BankrunProvider;

  before(async () => {
    const context = await startAnchor("", [
      { name: "cal", programId: new PublicKey("9KyJTD1SGaDa5VNnGSheBFtQJV5jPD2vqpD9H2ooqKEV") },
    ],[]);

    provider = new BankrunProvider(context);
    program = new Program<Cal>(IDL as Cal, provider);
  });

  it("adds two numbers", async () => {
    await program.methods.add(new anchor.BN(3), new anchor.BN(4)).rpc();
    // No state to assert — just ensure it runs
  });

  it("subtracts two numbers", async () => {
    await program.methods.subtract(new anchor.BN(10), new anchor.BN(6)).rpc();
  });

  it("multiplies two numbers", async () => {
    await program.methods.multiply(new anchor.BN(3), new anchor.BN(5)).rpc();
  });

  it("divides two numbers", async () => {
    await program.methods.divide(new anchor.BN(10), new anchor.BN(2)).rpc();
  });

  it("fails on divide by zero", async () => {
    try {
      await program.methods.divide(new anchor.BN(5), new anchor.BN(0)).rpc();
      expect.fail("Expected divide by zero to throw");
    } catch (err: any) {
      expect(err.error.errorMessage).to.equal("Cannot divide by zero.");
      console.log("Expected error:", err.error.errorMessage);
    }
  });
});








// import * as anchor from "@coral-xyz/anchor";
// import {Program} from "@coral-xyz/anchor";
// import {Cal} from "../target/types/cal"

// describe("calculator", () => {
//   const provider = anchor.AnchorProvider.env();
//   anchor.setProvider(provider);
//   const program = anchor.workspace.cal as Program<Cal>;

//   it("adds two numbers", async () => {
//     await program.methods.add(new anchor.BN(3), new anchor.BN(4)).rpc();
//   });

//   it("subtracts two numbers", async () => {
//     await program.methods.subtract(new anchor.BN(10), new anchor.BN(6)).rpc();
//   });

//   it("multiplies two numbers", async () => {
//     await program.methods.multiply(new anchor.BN(3), new anchor.BN(5)).rpc();
//   });

//   it("divides two numbers", async () => {
//     await program.methods.divide(new anchor.BN(10), new anchor.BN(2)).rpc();
//   });

//   it("fails on divide by zero", async () => {
//     try {
//       await program.methods.divide(new anchor.BN(5), new anchor.BN(0)).rpc();
//     } catch (err) {
//       console.log("Expected error:", err.error.errorMessage);
//     }
//   });
// });
