"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";

function shorten(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function WalletStatus() {
  const { address, isConnected, chain } = useAccount();

  // wagmi restores a persisted connection on the client after mount, which
  // the server can't know about — render nothing until then so the first
  // client render matches the server's (always-disconnected) HTML.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || !isConnected || !address) return null;

  return (
    <div className="flex items-center gap-2 font-mono text-xs text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-success" />
      <span className="text-ink">{shorten(address)}</span>
      {chain && (
        <span className="border border-line px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted">
          {chain.name}
        </span>
      )}
    </div>
  );
}
