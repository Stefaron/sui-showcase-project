module showcase_workshop::showcase_workshop;

use showcase_workshop::mock_aceGOLD::{MOCK_ACEGOLD, internal_mint, internal_burn};
use showcase_workshop::mock_usdc::MOCK_USDC;
use sui::coin::{Self, Coin, TreasuryCap};
use sui::object::{Self, UID};
use sui::transfer;
use sui::tx_context::{Self, TxContext};

/// Oracle harga emas (1 gram dalam USDC)
public struct Oracle has key {
    id: UID,
    price_xau_usdc: u64,
    admin: address,
}

/// Pool likuiditas USDC
public struct Pool has key {
    id: UID,
    reserve: Coin<MOCK_USDC>,
}

/// Bank shared object that stores TreasuryCaps
public struct Bank has key {
    id: UID,
    usdc_cap: TreasuryCap<MOCK_USDC>,
    acegold_cap: TreasuryCap<MOCK_ACEGOLD>,
}

/// ============= INIT =============
fun init(ctx: &mut TxContext) {
    let sender = tx_context::sender(ctx);
    let oracle = Oracle {
        id: object::new(ctx),
        price_xau_usdc: 100, // default: 1 gram = 100 USDC
        admin: sender,
    };
    transfer::share_object(oracle);

    let zero = coin::zero<MOCK_USDC>(ctx);

    let pool = Pool {
        id: object::new(ctx),
        reserve: zero,
    };
    transfer::share_object(pool);
}

/// Create and share Bank with TreasuryCaps
/// This should be called after deploying the token modules
public entry fun create_bank(
    usdc_cap: TreasuryCap<MOCK_USDC>,
    acegold_cap: TreasuryCap<MOCK_ACEGOLD>,
    ctx: &mut TxContext,
) {
    let bank = Bank {
        id: object::new(ctx),
        usdc_cap,
        acegold_cap,
    };
    transfer::share_object(bank);
}

/// Update oracle
public entry fun update_price(oracle: &mut Oracle, new_price: u64, ctx: &mut TxContext) {
    assert!(tx_context::sender(ctx) == oracle.admin, 1);
    oracle.price_xau_usdc = new_price;
}

/// ============= BANK FUNCTIONS =============
/// Anyone can mint USDC from the Bank
public entry fun bank_mint_usdc(
    bank: &mut Bank,
    amount: u64,
    ctx: &mut TxContext,
) {
    let minted = coin::mint(&mut bank.usdc_cap, amount, ctx);
    transfer::public_transfer(minted, tx_context::sender(ctx));
}

/// Deposit USDC and get aceGold using Bank
public entry fun bank_deposit_usdc_mint_gold(
    mut usdc_in: Coin<MOCK_USDC>,
    amount: u64,
    pool: &mut Pool,
    oracle: &Oracle,
    bank: &mut Bank,
    ctx: &mut TxContext,
) {
    let user_balance = coin::value(&usdc_in);
    assert!(user_balance >= amount, 5);

    let price = oracle.price_xau_usdc;
    let minted = amount / price;
    assert!(minted > 0, 2);

    // split USDC coin
    let usdc_to_deposit;
    if (user_balance == amount) {
        usdc_to_deposit = usdc_in;
    } else {
        usdc_to_deposit = coin::split(&mut usdc_in, amount, ctx);
        transfer::public_transfer(usdc_in, tx_context::sender(ctx));
    };

    coin::join(&mut pool.reserve, usdc_to_deposit);

    let ace = internal_mint(minted, &mut bank.acegold_cap, ctx);
    transfer::public_transfer(ace, tx_context::sender(ctx));
}

/// Redeem aceGold and pay USDC to merchant using Bank
public entry fun bank_redeem_gold_pay_usdc(
    mut ace_in: Coin<MOCK_ACEGOLD>,
    amount_usdc: u64,
    merchant: address,
    pool: &mut Pool,
    oracle: &Oracle,
    bank: &mut Bank,
    ctx: &mut TxContext,
) {
    let price = oracle.price_xau_usdc;
    let required_ace = amount_usdc / price;

    let user_balance = coin::value(&ace_in);
    assert!(user_balance >= required_ace, 3);

    // split ace
    let ace_pay;
    if (user_balance == required_ace) {
        ace_pay = ace_in;
    } else {
        ace_pay = coin::split(&mut ace_in, required_ace, ctx);
        transfer::public_transfer(ace_in, tx_context::sender(ctx));
    };
    internal_burn(ace_pay, &mut bank.acegold_cap);

    // ambil USDC dari pool
    let pool_balance = coin::value(&pool.reserve);
    assert!(pool_balance >= amount_usdc, 4);

    let usdc_pay = coin::split(&mut pool.reserve, amount_usdc, ctx);

    transfer::public_transfer(usdc_pay, merchant);
}

/// ============= DEPOSIT =============
public entry fun deposit_usdc_mint_gold(
    mut usdc_in: Coin<MOCK_USDC>,
    amount: u64,
    pool: &mut Pool,
    oracle: &Oracle,
    ace_cap: &mut TreasuryCap<MOCK_ACEGOLD>,
    ctx: &mut TxContext,
) {
    let user_balance = coin::value(&usdc_in);
    assert!(user_balance >= amount, 5);

    let price = oracle.price_xau_usdc;
    let minted = amount / price;
    assert!(minted > 0, 2);

    // split USDC coin
    let usdc_to_deposit;
    if (user_balance == amount) {
        usdc_to_deposit = usdc_in;
    } else {
        usdc_to_deposit = coin::split(&mut usdc_in, amount, ctx);
        transfer::public_transfer(usdc_in, tx_context::sender(ctx));
    };

    coin::join(&mut pool.reserve, usdc_to_deposit);

    let ace = internal_mint(minted, ace_cap, ctx);
    transfer::public_transfer(ace, tx_context::sender(ctx));
}

/// ============= PAYMENT =============
public entry fun redeem_gold_pay_usdc(
    mut ace_in: Coin<MOCK_ACEGOLD>,
    amount_usdc: u64,
    merchant: address,
    pool: &mut Pool,
    oracle: &Oracle,
    ace_cap: &mut TreasuryCap<MOCK_ACEGOLD>,
    ctx: &mut TxContext,
) {
    let price = oracle.price_xau_usdc;
    let required_ace = amount_usdc / price;

    let user_balance = coin::value(&ace_in);
    assert!(user_balance >= required_ace, 3);

    // split ace
    let ace_pay;
    if (user_balance == required_ace) {
        ace_pay = ace_in;
    } else {
        ace_pay = coin::split(&mut ace_in, required_ace, ctx);
        transfer::public_transfer(ace_in, tx_context::sender(ctx));
    };
    internal_burn(ace_pay, ace_cap);

    // ambil USDC dari pool
    let pool_balance = coin::value(&pool.reserve);
    assert!(pool_balance >= amount_usdc, 4);

    let usdc_pay = coin::split(&mut pool.reserve, amount_usdc, ctx);

    transfer::public_transfer(usdc_pay, merchant);
}
