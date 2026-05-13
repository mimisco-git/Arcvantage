# Mimisco Nexus Architecture

Mimisco Nexus is a production-grade cross-border payment engine designed for the high-volume UAE market. It leverages the Circle Arc Ecosystem to achieve sub-second finality and regulated stablecoin liquidity.

## System Components

### 1. IdentityManager (Circle Programmable Wallets)
- **Role**: Handles non-custodial user onboarding.
- **Implementation**: Uses Circle's MPC (Multi-Party Computation) wallet infrastructure to provide an "invisible crypto" experience. Users interact with traditional UI while the backend manages programmatic signers.

### 2. LiquidityRouter (Circle Gateway)
- **Role**: Abstracts chain complexity and manages USDC liquidity.
- **Implementation**: Provides a unified USDC balance view across multiple supported chains, automatically routing liquidity via CCTP where necessary.

### 3. FXEngine (StableFX RFQ)
- **Role**: Handles currency translation from Fiat concepts (AED) to Stablecoin settlement (USDC).
- **Implementation**: A Request-for-Quote (RFQ) logic layer that locks in rates for settlement windows, ensuring predictable costs for B2B entities.

### 4. AgentController (Agentic Escrow)
- **Role**: Autonomous decision layer for fund release.
- **Implementation**: A Google Gemini powered logic layer that monitors external data (e.g., shipping milestones, BOL uploads) and triggers the release of funds from the Arc L1 Escrow smart contract.

## Smart Contract Layer
- **Environment**: Circle Arc (Shannon) Testnet.
- **Core Logic**: `AgenticEscrow.sol` handles the secure holding of funds. Only the authorized Agent Controller or the Admin can release or refund settlements based on programmatically verified conditions.

## Technical Stack
- **Frontend**: React 19, Vite, Tailwind CSS, Motion.
- **Backend**: Node.js (Express), Circle REST APIs.
- **Blockchain**: Arc L1 (EVM-compatible), ethers/viem.
- **AI**: Google Gemini 1.5 Flash (as the Agentic Controller).
