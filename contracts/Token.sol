// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract YourToken is ERC20 {
    address public faucet;

    constructor() ERC20("YourToken", "YTK") {}

    function setFaucet(address _faucet) external {
        require(faucet == address(0), "Faucet already set");
        faucet = _faucet;
    }

    function mint(address to, uint256 amount) external {
        require(msg.sender == faucet, "Only faucet can mint");
        _mint(to, amount);
    }
}
