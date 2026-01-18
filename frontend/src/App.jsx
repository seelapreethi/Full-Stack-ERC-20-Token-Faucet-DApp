import { useEffect, useState } from "react";
import { connectWallet } from "./utils/wallet";
import {
  getBalance,
  requestTokens,
  canClaim,
  getRemainingAllowance,
} from "./utils/contracts";

function App() {
  const [address, setAddress] = useState(null);
  const [balance, setBalance] = useState("0");
  const [eligible, setEligible] = useState(false);
  const [allowance, setAllowance] = useState("0");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadUserData = async (addr) => {
    setBalance(await getBalance(addr));
    setEligible(await canClaim(addr));
    setAllowance(await getRemainingAllowance(addr));
  };

  const handleConnect = async () => {
    try {
      const addr = await connectWallet();
      setAddress(addr);
      await loadUserData(addr);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleClaim = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      await requestTokens();
      await loadUserData(address);
      setSuccess("Tokens claimed successfully ");
    } catch (err) {
      setError(err.reason || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h2>Token Faucet DApp</h2>

      {!address ? (
        <button onClick={handleConnect}>Connect Wallet</button>
      ) : (
        <>
          <p><b>Address:</b> {address}</p>
          <p><b>Balance:</b> {balance}</p>
          <p><b>Remaining Allowance:</b> {allowance}</p>
          <p>
            <b>Eligible:</b> {eligible ? "Yes" : "No"}
          </p>

          <button
            onClick={handleClaim}
            disabled={!eligible || loading}
          >
            {loading ? "Claiming..." : "Claim Tokens"}
          </button>
        </>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  );
}

export default App;
