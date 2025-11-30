module showcase_workshop::mock_usdc;

use sui::coin::{Self, TreasuryCap};
use sui::coin_registry;
use sui::transfer;
use sui::tx_context::TxContext;

/// One-time witness untuk token mock USDC (juga tipe koin).
public struct MOCK_USDC has drop {}

/// Initializer otomatis saat publish: buat USDC dan serahkan kapabilitas ke publisher.
fun init(witness: MOCK_USDC, ctx: &mut TxContext) {
    let (builder, cap) = coin_registry::new_currency_with_otw(
        witness,
        9,
        b"USDC".to_string(),
        b"Mock USDC".to_string(),
        b"Mock USD Coin on Sui".to_string(),
        b"".to_string(),
        ctx,
    );
    // let metadata_cap = coin_registry::finalize(builder, ctx);
    let metadata_cap = builder.finalize(ctx);
    transfer::public_transfer(cap, ctx.sender());
    transfer::public_transfer(metadata_cap, ctx.sender());
}

/// Mint USDC ke caller.
public entry fun mint_usdc(cap: &mut TreasuryCap<MOCK_USDC>, amount: u64, ctx: &mut TxContext) {
    let minted = coin::mint(cap, amount, ctx);
    transfer::public_transfer(minted, ctx.sender());
}
