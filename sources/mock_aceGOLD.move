module showcase_workshop::mock_aceGOLD;

use sui::coin;
use sui::coin_registry;
use sui::transfer;
use sui::tx_context::TxContext;

/// One-time witness untuk token mock ACEGOLD (juga tipe koin).
public struct MOCK_ACEGOLD has drop {}

/// Initializer otomatis saat publish: buat ACEGOLD dan serahkan kapabilitas ke publisher.
fun init(witness: MOCK_ACEGOLD, ctx: &mut TxContext) {
    let (builder, cap) = coin_registry::new_currency_with_otw(
        witness,
        9,
        b"ACEGOLD".to_string(),
        b"Mock ACEGOLD".to_string(),
        b"Mock ACE Gold on Sui".to_string(),
        b"".to_string(),
        ctx,
    );
    // let metadata_cap = coin_registry::finalize(builder, ctx);
    let metadata_cap = builder.finalize(ctx);
    transfer::public_transfer(cap, ctx.sender());
    transfer::public_transfer(metadata_cap, ctx.sender());
}

/// Helper untuk mint
public fun internal_mint(
    amount: u64,
    cap: &mut coin::TreasuryCap<MOCK_ACEGOLD>,
    ctx: &mut TxContext,
): coin::Coin<MOCK_ACEGOLD> {
    coin::mint(cap, amount, ctx)
}

/// Helper untuk burn
public fun internal_burn(c: coin::Coin<MOCK_ACEGOLD>, cap: &mut coin::TreasuryCap<MOCK_ACEGOLD>) {
    coin::burn(cap, c);
}
