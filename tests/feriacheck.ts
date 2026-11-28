import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Keypair, PublicKey, SystemProgram } from "@solana/web3.js";
import { expect } from "chai";
import { Feriacheck } from "../target/types/feriacheck";

const HOLD_SEED = Buffer.from("hold");

function holdPda(
  programId: PublicKey,
  seller: PublicKey,
  holdId: anchor.BN
): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [HOLD_SEED, seller.toBuffer(), holdId.toArrayLike(Buffer, "le", 8)],
    programId
  );
}

describe("feriacheck", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Feriacheck as Program<Feriacheck>;
  const seller = (provider.wallet as anchor.Wallet).payer;

  it("create → accept → complete", async () => {
    const buyer = Keypair.generate();
    const holdId = new anchor.BN(1);
    const [hold] = holdPda(program.programId, seller.publicKey, holdId);

    await program.methods
      .createHold(
        holdId,
        "Chompa roja",
        "Talla M, La Ramada",
        new anchor.BN(5000)
      )
      .accounts({
        seller: seller.publicKey,
        buyer: buyer.publicKey,
        hold,
        systemProgram: SystemProgram.programId,
      })
      .rpc();

    let account = await program.account.hold.fetch(hold);
    expect(account.status).to.deep.equal({ pending: {} });
    expect(account.depositAmount.toNumber()).to.equal(5000);

    await program.methods
      .acceptHold()
      .accounts({ buyer: buyer.publicKey, hold })
      .signers([buyer])
      .rpc();

    account = await program.account.hold.fetch(hold);
    expect(account.status).to.deep.equal({ accepted: {} });

    await program.methods
      .completeHold()
      .accounts({ seller: seller.publicKey, hold })
      .rpc();

    account = await program.account.hold.fetch(hold);
    expect(account.status).to.deep.equal({ completed: {} });
  });

  it("create → cancel (solo Pending)", async () => {
    const buyer = Keypair.generate();
    const holdId = new anchor.BN(2);
    const [hold] = holdPda(program.programId, seller.publicKey, holdId);

    await program.methods
      .createHold(
        holdId,
        "Auriculares",
        "Usados, feria 16 de Julio",
        new anchor.BN(2000)
      )
      .accounts({
        seller: seller.publicKey,
        buyer: buyer.publicKey,
        hold,
        systemProgram: SystemProgram.programId,
      })
      .rpc();

    await program.methods
      .cancelHold()
      .accounts({ seller: seller.publicKey, hold })
      .rpc();

    const account = await program.account.hold.fetch(hold);
    expect(account.status).to.deep.equal({ cancelled: {} });
  });

  it("rechaza accept de wallet que no es buyer", async () => {
    const buyer = Keypair.generate();
    const impostor = Keypair.generate();
    const holdId = new anchor.BN(3);
    const [hold] = holdPda(program.programId, seller.publicKey, holdId);

    await program.methods
      .createHold(holdId, "Bici", "Rodado 26", new anchor.BN(15000))
      .accounts({
        seller: seller.publicKey,
        buyer: buyer.publicKey,
        hold,
        systemProgram: SystemProgram.programId,
      })
      .rpc();

    let failed = false;
    try {
      await program.methods
        .acceptHold()
        .accounts({ buyer: impostor.publicKey, hold })
        .signers([impostor])
        .rpc();
    } catch {
      failed = true;
    }
    expect(failed).to.equal(true);
  });
});
