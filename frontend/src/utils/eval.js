import {
  getBalance,
  requestTokens,
  canClaim,
  getRemainingAllowance
} from "./contracts";

import { connectWallet } from "./wallet";

window.__EVAL__ = {
  connectWallet: async () => {
    return await connectWallet();
  },

  requestTokens: async () => {
    const txHash = await requestTokens();
    return txHash;
  },

  getBalance: async (address) => {
    return await getBalance(address);
  },

  canClaim: async (address) => {
    return await canClaim(address);
  },

  getRemainingAllowance: async (address) => {
    return await getRemainingAllowance(address);
  },

  getContractAddresses: async () => {
    return {
      token: import.meta.env.VITE_TOKEN_ADDRESS,
      faucet: import.meta.env.VITE_FAUCET_ADDRESS
    };
  }
};
