import { ethers } from "ethers";
import TokenABI from "../abis/Token.json";
import FaucetABI from "../abis/TokenFaucet.json";


const RPC_URL = import.meta.env.VITE_RPC_URL;
const TOKEN_ADDRESS = import.meta.env.VITE_TOKEN_ADDRESS;
const FAUCET_ADDRESS = import.meta.env.VITE_FAUCET_ADDRESS;

/* ---------- Providers ---------- */

export const getProvider = () =>
  new ethers.JsonRpcProvider(RPC_URL);

export const getSigner = async () => {
  const provider = new ethers.BrowserProvider(window.ethereum);
  return provider.getSigner();
};

/* ---------- Contracts ---------- */

export const getTokenContract = async () => {
  const signer = await getSigner();
  return new ethers.Contract(TOKEN_ADDRESS, TokenABI.abi, signer);
};

export const getFaucetContract = async () => {
  const signer = await getSigner();
  return new ethers.Contract(FAUCET_ADDRESS, FaucetABI.abi, signer);
};

/* ---------- Read Functions ---------- */

export const getBalance = async (address) => {
  const token = await getTokenContract();
  return (await token.balanceOf(address)).toString();
};

export const canClaim = async (address) => {
  const faucet = await getFaucetContract();
  return await faucet.canClaim(address);
};

export const getRemainingAllowance = async (address) => {
  const faucet = await getFaucetContract();
  return (await faucet.remainingAllowance(address)).toString();
};

/* ---------- Write Functions ---------- */

export const requestTokens = async () => {
  const faucet = await getFaucetContract();
  const tx = await faucet.requestTokens();
  await tx.wait();
  return tx.hash;
};
