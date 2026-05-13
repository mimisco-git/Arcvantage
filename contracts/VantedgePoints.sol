// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title VantedgePoints
 * @dev Reputation and Point System for the ArcVantage Economic OS.
 * Tracks activity based on volume, frequency, and repayment history.
 * Provides hooks for gas subsidies and service fee discounts.
 */
contract VantedgePoints {
    struct Reputation {
        uint256 volume;        // Total volume settled in USDC
        uint256 frequency;     // Number of transactions
        uint256 history;       // Successful vs failed ratio (scaled)
        uint256 points;        // Current point balance
        uint256 lastActivity;  // Timestamp of last action
        uint256 creditLimit;   // Calculated borrowing capacity in USDC
        bool isZKVerified;     // Whether user has an active ZK-Privacy proof
    }

    mapping(address => Reputation) public userReputation;
    address public owner;
    
    event ReputationUpdated(address indexed user, uint256 points, string reason);
    event BenefitsApplied(address indexed user, uint256 gasSubsidy, uint256 feeDiscount);
    event CreditLimitUpdated(address indexed user, uint256 newLimit);

    modifier onlyOwner() {
        require(msg.sender == owner, "Unauthorized");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Record a user transaction to update points and credit capacity.
     */
    function recordActivity(address user, uint256 volume, bool successful) external onlyOwner {
        Reputation storage rep = userReputation[user];
        
        rep.volume += volume;
        rep.frequency += 1;
        rep.lastActivity = block.timestamp;
        
        uint256 earnedPoints = 0;
        
        if (successful) {
            rep.history += 100;
            earnedPoints = (volume / 10**6) * 10;
            if (rep.frequency % 10 == 0) {
                earnedPoints += 500;
            }
            // Dynamic Credit Capacity: 5% of lifetime volume if reputation is high
            if (rep.points > 50000) {
                rep.creditLimit = (rep.volume * 5) / 100;
            }
        } else {
            if (rep.history > 50) rep.history -= 50;
            rep.creditLimit = (rep.creditLimit * 80) / 100; // 20% credit slash on failure
        }
        
        rep.points += earnedPoints;
        emit ReputationUpdated(user, rep.points, "TX_ACTIVITY");
        emit CreditLimitUpdated(user, rep.creditLimit);
    }

    /**
     * @dev Calculate service fee discount based on points.
     * @param user The address to check.
     * @return discountBasisPoints The discount in basis points (e.g., 100 = 1%).
     */
    function getFeeDiscount(address user) public view returns (uint256) {
        uint256 p = userReputation[user].points;
        if (p > 100000) return 250; // 2.5% discount
        if (p > 50000) return 100;  // 1.0% discount
        if (p > 10000) return 25;   // 0.25% discount
        return 0;
    }

    /**
     * @dev Check gas subsidy eligibility.
     */
    function isGasSubsidyEligible(address user) public view returns (bool) {
        return userReputation[user].points > 25000;
    }
}
