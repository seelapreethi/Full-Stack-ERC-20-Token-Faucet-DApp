#  Token Faucet DApp

##  Project Overview

This project is a **Token Faucet DApp** that allows users to claim a fixed amount of ERC-20 tokens with enforced limitations.
The faucet prevents abuse by implementing a **cooldown period**, **lifetime claim limit**, and **admin pause control**.

The application consists of:

* **Smart contracts** deployed on the Sepolia testnet
* **Frontend** built with Vite + Ethers.js
* **Dockerized setup** for easy deployment and evaluation



##  Architecture

### Smart Contracts

**1. Token Contract**

* Standard ERC-20 token
* Minting restricted to the Faucet contract
* Used only for faucet distribution

**2. TokenFaucet Contract**

* Controls token distribution
* Enforces:

  * Fixed claim amount
  * 24-hour cooldown per user
  * Lifetime claim limit
* Admin-controlled pause functionality
* Emits `TokensClaimed` events for transparency



### Frontend Structure

frontend/
├── src/
│   ├── abis/              # Contract ABIs
│   ├── utils/
│   │   ├── wallet.js      # Wallet connection logic
│   │   ├── contracts.js   # Contract interaction helpers
│   │   └── eval.js        # Evaluation interface
│   ├── App.jsx
│   └── main.jsx
├── public/
└── Dockerfile


Frontend responsibilities:

* Wallet connection (MetaMask)
* Display token balance
* Show eligibility & remaining allowance
* Request tokens
* Expose evaluation functions via `window.__EVAL__`



##  Deployed Contracts (Sepolia)

| Contract | Address                 |
| -------- | ----------------------- |
| Token    | `0x789025B2c303a215Ba9881c500e641194Ba44615`  |
| Faucet   | `0x214d47d96FA7DdF0fd13a6b8faf4538adB246C07` |

 **Etherscan Links**

* Token: [https://sepolia.etherscan.io/address/0x789025B2c303a215Ba9881c500e641194Ba44615]
* Faucet: [https://sepolia.etherscan.io/address/0x214d47d96FA7DdF0fd13a6b8faf4538adB246C07]



##  Quick Start

###  Clone and setup environment

cp .env.example .env


Edit `.env` and provide:

* RPC URL
* Token address
* Faucet address


###  Run using Docker

docker compose up



###  Access Application

* Frontend: [http://localhost:3000](http://localhost:3000)
* Health Check: [http://localhost:3000/health](http://localhost:3000/health)


##  Configuration

### Environment Variables

| Variable              | Description                      |
| --------------------- | -------------------------------- |
| `VITE_RPC_URL`        | Sepolia RPC endpoint             |
| `VITE_TOKEN_ADDRESS`  | Deployed ERC-20 token address    |
| `VITE_FAUCET_ADDRESS` | Deployed faucet contract address |


## Design Decisions

### Faucet Amount

* **100 tokens per request**
* Enough for testing without excessive inflation

### Cooldown Period

* **24 hours**
* Prevents rapid repeated claims

### Lifetime Claim Limit

* **10 claims per address**
* Protects faucet from long-term abuse

### Token Supply

* No fixed total supply
* Tokens minted only through faucet
* Ensures controlled distribution



##  Testing Approach

### Smart Contract Testing

* Implemented using **Hardhat + Chai**
* Covered:

  * Successful token claims
  * Cooldown enforcement
  * Lifetime limit enforcement
  * Admin pause functionality
  * Event emission
  * Multi-user independence

### Frontend Testing

* Manual interaction via browser
* Verified:

  * Wallet connection
  * Token balance updates
  * Eligibility logic
  * Cooldown behavior
  * Error handling
  * Evaluation interface functions



##  Security Considerations

* Minting restricted to Faucet contract only
* Admin-only pause control
* Cooldown & lifetime limits prevent abuse
* Reverts on invalid claims
* No private keys exposed in frontend
* Environment variables used for sensitive configuration



## ⚠ Known Limitations & Future Improvements

* No gas optimization for batch claims
* Cooldown time requires real waiting (24h)
* UI can be enhanced with better UX & notifications
* Faucet admin role not transferable
* No on-chain governance


##  Evaluation Interface

The following functions are exposed for evaluation:

window.__EVAL__ = {
  connectWallet,
  requestTokens,
  getBalance,
  canClaim,
  getRemainingAllowance,
  getContractAddresses
}




##  Docker Health Check

The application exposes a health endpoint:


GET /health → 200 OK


Used by Docker for container health verification.


##  Application Screenshots

### Wallet Connected
![Wallet Connected](screenshots/wallet-connected.png)

### Token Balance Display
![Balance](screenshots/balance-display.png)

### Successful Token Claim
![Claim Success](screenshots/successful-claim.png)

### Cooldown Error
![Cooldown Error](screenshots/cooldown-error.png)

### Faucet Paused Error
![Paused Error](screenshots/paused-error.png)

> **Note on Cooldown and Paused Screenshots:**  
> The faucet contract enforces a 24-hour cooldown and admin-controlled pause.  
> While the UI does not display explicit error messages when attempting claims during cooldown or when paused, these     actions are correctly reverted on-chain.  
> Users attempting such actions will not receive additional tokens, ensuring the rules are enforced as designed.


