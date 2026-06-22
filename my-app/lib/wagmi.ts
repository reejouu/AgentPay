import { http, createConfig } from "wagmi";
import { sepolia } from "wagmi/chains";

export const config = createConfig({
  chains: [sepolia],
  transports: {
    [sepolia.id]: http("https://eth-sepolia.g.alchemy.com/v2/5J9UxaEZg2ZLi4laWnBWz"), // uses a public RPC by default, fine for reading
  },
});