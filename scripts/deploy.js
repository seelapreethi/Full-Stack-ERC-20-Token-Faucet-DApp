const hre = require("hardhat");
const fs = require("fs");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with:", deployer.address);
  console.log("Account balance:", (await deployer.provider.getBalance(deployer.address)).toString());

  // 1. Deploy Token
  const Token = await hre.ethers.getContractFactory("YourToken");
  const token = await Token.deploy();
  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();
  console.log("Token deployed to:", tokenAddress);

  // 2. Deploy Faucet
  const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
  const faucet = await Faucet.deploy(tokenAddress);
  await faucet.waitForDeployment();

  const faucetAddress = await faucet.getAddress();
  console.log("Faucet deployed to:", faucetAddress);

  // 3. Grant minting role to faucet
  const tx = await token.setFaucet(faucetAddress);
  await tx.wait();

  console.log("Faucet granted minting permission");

  // 4. Save addresses for frontend
  const addresses = {
    token: tokenAddress,
    faucet: faucetAddress,
    network: hre.network.name,
  };

  fs.writeFileSync("deployment.json", JSON.stringify(addresses, null, 2));
  console.log("Deployment addresses saved to deployment.json");

  // 5. Verify contracts
  if (hre.network.name !== "hardhat") {
    await hre.run("verify:verify", {
      address: tokenAddress,
      constructorArguments: [],
    });

    await hre.run("verify:verify", {
      address: faucetAddress,
      constructorArguments: [tokenAddress],
    });
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
