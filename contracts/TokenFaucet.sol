// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IToken {
    function mint(address to, uint256 amount) external;
}

contract TokenFaucet {
    IToken public token;
    address public admin;
    bool public paused;

    mapping(address => uint256) public lastClaim;
    mapping(address => uint256) public totalClaims;

    uint256 public constant CLAIM_AMOUNT = 100 ether;
    uint256 public constant COOLDOWN = 1 days;
    uint256 public constant MAX_CLAIMS = 10;

    event TokensClaimed(address user, uint256 amount, uint256 time);

    constructor(address _token) {
        token = IToken(_token);
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    function setPaused(bool _paused) external onlyAdmin {
        paused = _paused;
    }

    function requestTokens() external {
        require(!paused, "Faucet is paused");
        require(canClaim(msg.sender), "Not eligible to claim");

        lastClaim[msg.sender] = block.timestamp;
        totalClaims[msg.sender]++;

        token.mint(msg.sender, CLAIM_AMOUNT);

        emit TokensClaimed(msg.sender, CLAIM_AMOUNT, block.timestamp);
    }

    /* ================= READ FUNCTIONS ================= */

    function canClaim(address user) public view returns (bool) {
        if (paused) return false;
        if (totalClaims[user] >= MAX_CLAIMS) return false;

        if (lastClaim[user] == 0) return true;

        return block.timestamp - lastClaim[user] >= COOLDOWN;
    }

    function remainingAllowance(address user) external view returns (uint256) {
        return MAX_CLAIMS - totalClaims[user];
    }

    function nextClaimTime(address user) external view returns (uint256) {
        if (lastClaim[user] == 0) return 0;
        return lastClaim[user] + COOLDOWN;
    }
}
