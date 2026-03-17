// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract BasefallScores {
    event BestScoreUpdated(address indexed player, uint256 score);

    mapping(address => uint256) public bestScore;

    function submitScore(uint256 score) external {
        uint256 current = bestScore[msg.sender];
        if (score > current) {
            bestScore[msg.sender] = score;
            emit BestScoreUpdated(msg.sender, score);
        }
    }
}
