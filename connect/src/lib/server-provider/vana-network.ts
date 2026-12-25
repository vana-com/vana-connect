/**
 * The Vana network that hosted Personal Servers join: where Connect registers
 * them, and what each server is told to use. Both read it from here, so a
 * server can never report another Gateway than the one that knows it.
 */
const GATEWAY_URLS: Record<number, string> = {
  1480: "https://dp-rpc.vana.org",
  14800: "https://dp-rpc.moksha.vana.org",
};

const chainId = Number(
  process.env.NEXT_PUBLIC_VANA_CHAIN_ID ?? process.env.VANA_CHAIN_ID ?? 1480,
);
const gatewayUrl = GATEWAY_URLS[chainId];
if (!gatewayUrl) throw new Error(`No Vana Gateway for chain ${chainId}`);

export const VANA_NETWORK = {
  chainId,
  gatewayUrl,
  /** DataPortabilityServersV2; the same address on both chains. */
  serversContract: "0xCae2CE0e9caa6643ed28186cF57bd40Bd9E17Eab",
} as const;
