// Update these with your deployed contract addresses
export const PACKAGE_ID = "0x1c52ae6aa0b20367a31ce05751ac00f75395343a026b6a2e9b7fe86747fffafc";
export const ORACLE_ID = "0xedf0b48ade38b4c523d5bee16cb85e600a06f844b52760852f74b2f49566b906";
export const POOL_ID = "0xa56e4c9ee5321fbc0d54aaf88501eb1f308a99dbcc40fdf14bff252da9297797";
export const ACEGOLD_TREASURY_CAP_ID = "0xce5df7b2883e79141a8547706842d3353ce81abdc23ee3eee663decf621bbcae";

// Coin types - update with your package ID
// Note: Coin object IDs should NOT be hardcoded as they are consumed in transactions
// Instead, query the user's coins dynamically using useSuiClient().getCoins()
export const MOCK_USDC_TYPE = `${PACKAGE_ID}::mock_usdc::MOCK_USDC`;
export const MOCK_ACEGOLD_TYPE = `${PACKAGE_ID}::mock_aceGOLD::MOCK_ACEGOLD`;
