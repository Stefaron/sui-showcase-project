"use client";

import {
  ConnectButton,
  useCurrentAccount,
  useDisconnectWallet,
} from "@mysten/dapp-kit";

export function WalletConnect() {
  const account = useCurrentAccount();
  const { mutate: disconnect } = useDisconnectWallet();

  return (
    <div className="flex items-center gap-4">
      {account ? (
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <div className="text-gray-500">Connected</div>
            <div className="font-mono text-xs">
              {account.address.slice(0, 6)}...{account.address.slice(-4)}
            </div>
          </div>
          <button
            onClick={() => disconnect()}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <ConnectButton className="!px-4 !py-2 !bg-blue-600 !text-white !rounded-lg hover:!bg-blue-700 !transition-colors" />
      )}
    </div>
  );
}