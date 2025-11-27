import { useState, useEffect } from "react";

export interface CryptoData {
  price: number;
  marketCap: number;
  volume24h: number;
  liquidity: number;
  loading: boolean;
  error: string | null;
}

const SOLANA_TOKEN_ADDRESS = "2a4KeEEec4XkRTDysxWu6UsnuoRCnYPbi9eQbevVpuMp";

export const useCryptoData = (): CryptoData => {
  const [data, setData] = useState<CryptoData>({
    price: 0,
    marketCap: 0,
    volume24h: 0,
    liquidity: 0,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        // Fetch Solana token data from DexScreener API (free, no auth required)
        // DexScreener is reliable for Solana token data
        const dexscreenerResponse = await fetch(
          `https://api.dexscreener.com/latest/dex/tokens/${SOLANA_TOKEN_ADDRESS}`
        ).catch(() => null);

        if (dexscreenerResponse?.ok) {
          const dexData = await dexscreenerResponse.json();

          if (dexData.pairs && dexData.pairs.length > 0) {
            const pair = dexData.pairs[0];

            setData({
              price: parseFloat(pair.priceUsd) || 0,
              marketCap: pair.marketCap ? pair.marketCap / 1000000 : 0, // convert to millions
              volume24h: pair.volume?.h24 ? pair.volume.h24 / 1000000 : 0, // convert to millions
              liquidity: pair.liquidity?.usd ? pair.liquidity.usd / 1000000 : 0, // convert to millions
              loading: false,
              error: null,
            });
            return;
          }
        }

        // Fallback: Try Jupiter API for price quote
        const jupiterResponse = await fetch(
          `https://public.mainnet.jup.ag/quote?inputMint=${SOLANA_TOKEN_ADDRESS}&outputMint=EPjFWaLb3d7z5pwLSE6Jba8rJAyahEaD6SyKwFHfpc1j&amount=1000000000`
        ).catch(() => null);

        if (jupiterResponse?.ok) {
          const jupiterData = await jupiterResponse.json();
          if (jupiterData.outAmount) {
            const priceInUSDC = Number(jupiterData.outAmount) / 1000000000;

            setData({
              price: priceInUSDC,
              marketCap: (priceInUSDC * 1000000000) / 1000000, // Assumes 1B supply
              volume24h: 0, // Jupiter doesn't provide volume
              liquidity: 0, // Jupiter doesn't provide liquidity
              loading: false,
              error: null,
            });
            return;
          }
        }

        throw new Error("All APIs unavailable");
      } catch (err) {
        console.error("Error fetching crypto data:", err);
        setData((prev) => ({
          ...prev,
          loading: false,
          error: "Unable to fetch real-time data",
          // Fallback values
          price: 0.0042,
          marketCap: 50.2,
          volume24h: 12.5,
          liquidity: 2.5,
        }));
      }
    };

    fetchCryptoData();

    // Refresh data every 30 seconds
    const interval = setInterval(fetchCryptoData, 30000);

    return () => clearInterval(interval);
  }, []);

  return data;
};
