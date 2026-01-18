const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token Faucet DApp", function () {
  let token;
  let faucet;
  let owner;
  let user1;
  let user2;

  const CLAIM_AMOUNT = ethers.parseEther("100");
  const DAY = 24 * 60 * 60;

  beforeEach(async function () {
    [owner, user1, user2] = await ethers.getSigners();

    // Deploy Token
    const Token = await ethers.getContractFactory("YourToken");
    token = await Token.deploy();
    await token.waitForDeployment();

    // Deploy Faucet
    const Faucet = await ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(await token.getAddress());
    await faucet.waitForDeployment();

    // Authorize faucet
    await token.setFaucet(await faucet.getAddress());
  });

  it("should allow a user to claim tokens successfully", async function () {
    await faucet.connect(user1).requestTokens();
    expect(await token.balanceOf(user1.address)).to.equal(CLAIM_AMOUNT);
  });

  it("should enforce 24 hour cooldown", async function () {
    await faucet.connect(user1).requestTokens();
    await expect(
      faucet.connect(user1).requestTokens()
    ).to.be.revertedWith("Cooldown or limit reached");
  });

  it("should allow claim after cooldown period", async function () {
    await faucet.connect(user1).requestTokens();

    await ethers.provider.send("evm_increaseTime", [DAY]);
    await ethers.provider.send("evm_mine", []);

    await faucet.connect(user1).requestTokens();
    expect(await token.balanceOf(user1.address)).to.equal(CLAIM_AMOUNT * 2n);
  });

  it("should enforce lifetime claim limit", async function () {
    for (let i = 0; i < 10; i++) {
      await faucet.connect(user1).requestTokens();
      await ethers.provider.send("evm_increaseTime", [DAY]);
      await ethers.provider.send("evm_mine", []);
    }

    await expect(
      faucet.connect(user1).requestTokens()
    ).to.be.revertedWith("Lifetime limit exceeded");
  });

  it("should allow admin to pause faucet", async function () {
    await faucet.connect(owner).setPaused(true);
    expect(await faucet.paused()).to.equal(true);
  });

  it("should prevent claims when paused", async function () {
    await faucet.connect(owner).setPaused(true);
    await expect(
      faucet.connect(user1).requestTokens()
    ).to.be.revertedWith("Faucet is paused");
  });

  it("should prevent non-admin from pausing faucet", async function () {
    await expect(
      faucet.connect(user1).setPaused(true)
    ).to.be.revertedWith("Only admin");
  });

  it("should emit TokensClaimed event", async function () {
    await expect(faucet.connect(user1).requestTokens())
      .to.emit(faucet, "TokensClaimed")
      .withArgs(
        user1.address,
        CLAIM_AMOUNT,
        await ethers.provider.getBlock("latest").then(b => b.timestamp + 1)
      );
  });

  it("should allow multiple users to claim independently", async function () {
    await faucet.connect(user1).requestTokens();
    await faucet.connect(user2).requestTokens();

    expect(await token.balanceOf(user1.address)).to.equal(CLAIM_AMOUNT);
    expect(await token.balanceOf(user2.address)).to.equal(CLAIM_AMOUNT);
  });
});
