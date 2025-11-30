# aceGOLD Frontend

A modern Next.js frontend for the aceGOLD gold-backed token system on Sui blockchain.

## Features

- **Wallet Integration**: Connect with Sui wallets using @mysten/dapp-kit
- **Deposit & Mint**: Deposit USDC to mint aceGOLD tokens based on current gold price
- **Redeem & Pay**: Use aceGOLD to pay merchants with automatic USDC conversion
- **Oracle Management**: Update gold price oracle (admin only)
- **Responsive Design**: Beautiful UI with dark mode support

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Contract Addresses

Update the constants in `app/constants.ts` with your deployed contract addresses:

```typescript
export const PACKAGE_ID = "YOUR_PACKAGE_ID_HERE";
export const ORACLE_ID = "YOUR_ORACLE_OBJECT_ID_HERE";
export const POOL_ID = "YOUR_POOL_OBJECT_ID_HERE";
export const ACEGOLD_TREASURY_CAP_ID = "YOUR_ACEGOLD_TREASURY_CAP_ID_HERE";
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Deposit & Mint aceGOLD

1. Connect your Sui wallet
2. Enter your USDC coin object ID
3. Enter the amount of USDC you want to deposit
4. Click "Deposit USDC & Mint aceGOLD"

### Redeem & Pay Merchant

1. Enter your aceGOLD coin object ID
2. Enter the USDC payment amount
3. Enter the merchant's address
4. Click "Redeem aceGOLD & Pay Merchant"

### Update Oracle Price (Admin Only)

1. Enter the new gold price (1 gram in USDC)
2. Click "Update Price"

## How to Find Coin Object IDs

You can find your coin object IDs using the Sui Explorer:

1. Go to [Sui Explorer](https://suiscan.xyz/)
2. Search for your wallet address
3. Look for your USDC or aceGOLD coins in the "Objects" tab
4. Copy the object ID

Alternatively, use the Sui CLI:

```bash
sui client objects
```

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **@mysten/dapp-kit**: Sui wallet integration
- **@mysten/sui**: Sui blockchain SDK
- **@tanstack/react-query**: Data fetching and caching

## Smart Contract Functions

The frontend interacts with these Move functions:

- `deposit_usdc_mint_gold`: Deposit USDC and receive aceGOLD
- `redeem_gold_pay_usdc`: Burn aceGOLD to pay merchants in USDC
- `update_price`: Update the gold price oracle (admin only)

## Network Configuration

The app is configured to use Sui Testnet by default. You can change the network in `app/providers.tsx`.

## Build for Production

```bash
npm run build
npm start
```

## License

MIT