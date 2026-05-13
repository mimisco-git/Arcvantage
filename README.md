# Mimisco Nexus: Circle Gateway & UAE Remittance

Mimisco Nexus provides a seamless: "UAE to Global" bridge focusing on B2B settlement and retail remittance. 

## The Circle Gateway Abstraction

The core innovation of Mimisco Nexus is its use of the **Circle Gateway** to abstract the complexities of cross-chain liquidity. Traditionally: moving assets from one chain to another involves managing gas: wrapping tokens: and waiting for multi-minute finality.

Mimisco Nexus simplifies this into a single-chain experience:

1.  **Unified Balance**: Users see a single USDC balance. Whether the USDC is on the Arc L1 (UAE) or another supported network: the Circle Gateway provides an aggregated view.
2.  **Intent-Based Bridging**: When a user initiates a transfer: they sign a "Burn Intent." This intent authorizes the platform to burn USDC on the source chain (Arc) and mint it on the destination chain.
3.  **Cross-Chain Transfer Protocol (CCTP)**: The Gateway manages the CCTP lifecycle. It coordinates the `depositForBurn` call on Arc: fetches the off-chain attestation from Circle's Attestation Service: and executes the `receiveMessage` (mint) on the destination chain.
4.  **Arc Finality**: By leveraging the Arc Shannon Testnet: source transactions achieve finality in under 1 second. This allows the system to trigger the cross-chain logic almost instantly: making "Global" settlements feel as fast as local payments.

## Backend Service Integration

- **StableFXService**: Orchestrates the Request-for-Quote (RFQ) flow. It locks in the AED/USDC rate and ensures the quote is accepted before the transaction is pushed to the Arc Escrow contract.
- **GatewayController**: Manages the CCTP interaction. It handles the generation of burn intents and the retrieval of attestations.
- **TransactionMonitor**: A deterministic listener that tracks Arc blocks and verifies settlement finality to provide real-time feedback to the UI.

This architecture ensures that financial institutions in the UAE can move capital globally with the same trust and speed as local inter-bank transfers.
