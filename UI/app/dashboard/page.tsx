"use client";

import { useState } from "react";
import { useCurrentAccount, useSignAndExecuteTransaction, useSuiClient } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import { WalletConnect } from "@/components/WalletConnect";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  PACKAGE_ID,
  ORACLE_ID,
  POOL_ID,
  ACEGOLD_TREASURY_CAP_ID,
  MOCK_USDC_TYPE,
  MOCK_ACEGOLD_TYPE,
} from "../constants";

export default function Dashboard() {
  const account = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const suiClient = useSuiClient();

  // State for forms
  const [depositAmount, setDepositAmount] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [merchantAddress, setMerchantAddress] = useState("");
  const [newOraclePrice, setNewOraclePrice] = useState("");

  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState("");
  const [txDetails, setTxDetails] = useState<any>(null);

  const handleDepositAndMint = async () => {
    if (!account || !depositAmount) {
      setTxStatus("Please connect wallet and enter deposit amount");
      setTxDetails(null);
      return;
    }

    setLoading(true);
    setTxStatus("Processing...");
    setTxDetails(null);

    try {
      // Fetch user's USDC coins
      const usdcCoins = await suiClient.getCoins({
        owner: account.address,
        coinType: MOCK_USDC_TYPE,
      });

      if (!usdcCoins.data || usdcCoins.data.length === 0) {
        setTxStatus("Error");
        setTxDetails({
          error: "No USDC coins found in wallet. Please mint USDC first.",
          timestamp: new Date().toLocaleString(),
        });
        setLoading(false);
        return;
      }

      const tx = new Transaction();

      // Merge all USDC coins into one if there are multiple
      const [primaryCoin, ...remainingCoins] = usdcCoins.data;
      if (remainingCoins.length > 0) {
        tx.mergeCoins(
          tx.object(primaryCoin.coinObjectId),
          remainingCoins.map(coin => tx.object(coin.coinObjectId))
        );
      }

      // Split the exact amount needed
      const [paymentCoin] = tx.splitCoins(tx.object(primaryCoin.coinObjectId), [
        tx.pure.u64(depositAmount),
      ]);

      tx.moveCall({
        target: `${PACKAGE_ID}::showcase_workshop::deposit_usdc_mint_gold`,
        arguments: [
          paymentCoin,
          tx.pure.u64(depositAmount),
          tx.object(POOL_ID),
          tx.object(ORACLE_ID),
          tx.object(ACEGOLD_TREASURY_CAP_ID),
        ],
        typeArguments: [],
      });

      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: (result) => {
            setTxStatus("Success!");
            setTxDetails({
              digest: result.digest,
              effects: result.effects,
              timestamp: new Date().toLocaleString(),
            });
            setDepositAmount("");
          },
          onError: (error) => {
            setTxStatus("Error");
            setTxDetails({
              error: error.message,
              timestamp: new Date().toLocaleString(),
            });
          },
        }
      );
    } catch (error: any) {
      setTxStatus("Error");
      setTxDetails({
        error: error.message,
        timestamp: new Date().toLocaleString(),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRedeemAndPay = async () => {
    if (!account || !paymentAmount || !merchantAddress) {
      setTxStatus("Please connect wallet and fill all fields");
      setTxDetails(null);
      return;
    }

    setLoading(true);
    setTxStatus("Processing...");
    setTxDetails(null);

    try {
      // Fetch user's aceGOLD coins
      const aceGoldCoins = await suiClient.getCoins({
        owner: account.address,
        coinType: MOCK_ACEGOLD_TYPE,
      });

      if (!aceGoldCoins.data || aceGoldCoins.data.length === 0) {
        setTxStatus("Error");
        setTxDetails({
          error: "No aceGOLD coins found in wallet. Please deposit & mint first.",
          timestamp: new Date().toLocaleString(),
        });
        setLoading(false);
        return;
      }

      const tx = new Transaction();

      // Merge all aceGOLD coins into one if there are multiple
      const [primaryCoin, ...remainingCoins] = aceGoldCoins.data;
      if (remainingCoins.length > 0) {
        tx.mergeCoins(
          tx.object(primaryCoin.coinObjectId),
          remainingCoins.map(coin => tx.object(coin.coinObjectId))
        );
      }

      // Pass the merged coin to the contract - it will calculate required aceGOLD based on oracle price
      tx.moveCall({
        target: `${PACKAGE_ID}::showcase_workshop::redeem_gold_pay_usdc`,
        arguments: [
          tx.object(primaryCoin.coinObjectId),
          tx.pure.u64(paymentAmount),
          tx.pure.address(merchantAddress),
          tx.object(POOL_ID),
          tx.object(ORACLE_ID),
          tx.object(ACEGOLD_TREASURY_CAP_ID),
        ],
        typeArguments: [],
      });

      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: (result) => {
            setTxStatus("Success!");
            setTxDetails({
              digest: result.digest,
              effects: result.effects,
              timestamp: new Date().toLocaleString(),
            });
            setPaymentAmount("");
            setMerchantAddress("");
          },
          onError: (error) => {
            setTxStatus("Error");
            setTxDetails({
              error: error.message,
              timestamp: new Date().toLocaleString(),
            });
          },
        }
      );
    } catch (error: any) {
      setTxStatus("Error");
      setTxDetails({
        error: error.message,
        timestamp: new Date().toLocaleString(),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOracle = async () => {
    if (!account || !newOraclePrice) {
      setTxStatus("Please connect wallet and enter new price");
      setTxDetails(null);
      return;
    }

    setLoading(true);
    setTxStatus("Processing...");
    setTxDetails(null);

    try {
      const tx = new Transaction();

      tx.moveCall({
        target: `${PACKAGE_ID}::showcase_workshop::update_price`,
        arguments: [
          tx.object(ORACLE_ID),
          tx.pure.u64(newOraclePrice),
        ],
        typeArguments: [],
      });

      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: (result) => {
            setTxStatus("Success!");
            setTxDetails({
              digest: result.digest,
              effects: result.effects,
              timestamp: new Date().toLocaleString(),
            });
            setNewOraclePrice("");
          },
          onError: (error) => {
            setTxStatus("Error");
            setTxDetails({
              error: error.message,
              timestamp: new Date().toLocaleString(),
            });
          },
        }
      );
    } catch (error: any) {
      setTxStatus("Error");
      setTxDetails({
        error: error.message,
        timestamp: new Date().toLocaleString(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 to-amber-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </Link>
            <div>
              <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
                aceGOLD
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Gold-Backed Token on Sui
              </p>
            </div>
          </div>
          <WalletConnect />
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Deposit & Mint Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Deposit & Mint
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  USDC Amount
                </label>
                <input
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  placeholder="100"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <button
                onClick={handleDepositAndMint}
                disabled={loading || !account}
                className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {loading ? "Processing..." : "Deposit USDC & Mint aceGOLD"}
              </button>
            </div>
          </div>

          {/* Redeem & Pay Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Redeem & Pay
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  USDC Payment Amount
                </label>
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder="50"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Merchant Address
                </label>
                <input
                  type="text"
                  value={merchantAddress}
                  onChange={(e) => setMerchantAddress(e.target.value)}
                  placeholder="0x..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <button
                onClick={handleRedeemAndPay}
                disabled={loading || !account}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {loading ? "Processing..." : "Redeem aceGOLD & Pay Merchant"}
              </button>
            </div>
          </div>
        </div>

        {/* Oracle Update Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Update Oracle Price (Admin Only)
            </h2>
          </div>

          <div className="flex gap-4">
            <input
              type="number"
              value={newOraclePrice}
              onChange={(e) => setNewOraclePrice(e.target.value)}
              placeholder="New price (1 gram in USDC)"
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={handleUpdateOracle}
              disabled={loading || !account}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {loading ? "Processing..." : "Update Price"}
            </button>
          </div>
        </div>

        {/* Transaction Details */}
        {txStatus && (
          <div className={`rounded-xl shadow-lg p-6 mb-8 ${
            txStatus.includes("Success")
              ? "bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800"
              : txStatus.includes("Error")
              ? "bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800"
              : "bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800"
          }`}>
            <div className="flex items-center gap-3 mb-4">
              {txStatus.includes("Success") ? (
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : txStatus.includes("Error") ? (
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg className="w-8 h-8 text-blue-600 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              )}
              <h3 className={`text-xl font-bold ${
                txStatus.includes("Success")
                  ? "text-green-800 dark:text-green-200"
                  : txStatus.includes("Error")
                  ? "text-red-800 dark:text-red-200"
                  : "text-blue-800 dark:text-blue-200"
              }`}>
                {txStatus}
              </h3>
            </div>

            {txDetails && (
              <div className="space-y-3">
                {txDetails.timestamp && (
                  <div className="flex items-start gap-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-24">Time:</span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">{txDetails.timestamp}</span>
                  </div>
                )}

                {txDetails.digest && (
                  <>
                    <div className="flex items-start gap-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-24">Digest:</span>
                      <code className="text-sm text-gray-600 dark:text-gray-400 break-all bg-white dark:bg-gray-800 px-2 py-1 rounded">
                        {txDetails.digest}
                      </code>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <a
                        href={`https://suiscan.xyz/testnet/tx/${txDetails.digest}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                      >
                        View on Suiscan
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                      <a
                        href={`https://testnet.suivision.xyz/txblock/${txDetails.digest}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm font-medium"
                      >
                        View on SuiVision
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>

                    {txDetails.effects && (
                      <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded-lg">
                        <div className="flex items-start gap-2">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-24">Status:</span>
                          <span className={`text-sm font-medium ${
                            txDetails.effects.status?.status === "success"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}>
                            {txDetails.effects.status?.status || "Unknown"}
                          </span>
                        </div>
                        {txDetails.effects.gasUsed && (
                          <div className="flex items-start gap-2 mt-2">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-24">Gas Used:</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {txDetails.effects.gasUsed.computationCost || "N/A"}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}

                {txDetails.error && (
                  <div className="mt-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <div className="flex items-start gap-2">
                      <span className="text-sm font-medium text-red-700 dark:text-red-300 min-w-24">Error:</span>
                      <span className="text-sm text-red-600 dark:text-red-400 break-all">{txDetails.error}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Info Section */}
        <div className="mt-8 bg-amber-50 dark:bg-gray-700 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            How It Works
          </h3>
          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <div className="flex items-start gap-3">
              <span className="text-2xl">1.</span>
              <p><strong>Deposit & Mint:</strong> Deposit USDC to mint aceGOLD tokens based on the current gold price oracle.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">2.</span>
              <p><strong>Redeem & Pay:</strong> Use your aceGOLD tokens to pay merchants. The contract automatically converts aceGOLD to USDC at the current oracle price.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">3.</span>
              <p><strong>Oracle:</strong> The oracle price determines how much aceGOLD you get per USDC (1 gram of gold = X USDC).</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>Important:</strong> Before using this app, update the constants in <code className="bg-yellow-200 dark:bg-yellow-800 px-2 py-1 rounded">app/constants.ts</code> with your deployed contract addresses.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}