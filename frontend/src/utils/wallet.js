export const connectWallet = async () => {
  if (!window.ethereum) {
    throw new Error("MetaMask not installed");
  }

  const accounts = await window.ethereum.request({
    method: "eth_requestAccounts",
  });

  return accounts[0];
};

export const listenWalletChanges = (onChange) => {
  if (!window.ethereum) return;

  window.ethereum.on("accountsChanged", (accounts) => {
    onChange(accounts[0] || null);
  });

  window.ethereum.on("chainChanged", () => {
    window.location.reload();
  });
};
