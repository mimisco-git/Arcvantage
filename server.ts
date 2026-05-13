import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { StableFXService } from "./src/services/backend/StableFXService";
import { GatewayController } from "./src/services/backend/GatewayController";
import { TransactionMonitor } from "./src/services/backend/TransactionMonitor";

dotenv.config();

import { StableFXEngine } from "./src/services/backend/StableFXEngine";
import { UnifiedBalanceController } from "./src/services/backend/UnifiedBalanceController";

dotenv.config();

const fxService = new StableFXEngine();
const unifiedController = new UnifiedBalanceController();
const txMonitor = new TransactionMonitor();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- StableFX RFQ Endpoints ---
  app.get("/api/fx/rfq", async (req, res) => {
    try {
      const amount = parseFloat(req.query.amount as string);
      const currency = (req.query.currency as string) || "AED";
      const quote = await fxService.requestRFQ(currency, amount);
      res.json(quote);
    } catch (error) {
      res.status(500).json({ error: "FX Engine unavailable" });
    }
  });

  app.post("/api/fx/settle", async (req, res) => {
    const { quoteId, signature } = req.body;
    const result = await fxService.broadcastSignatures(quoteId, signature);
    res.json(result);
  });

  // --- Unified Balance & Gateway ---
  app.get("/api/liquidity/balance", async (req, res) => {
    const balance = await unifiedController.getUnifiedBalance("0x0");
    res.json(balance);
  });

  app.post("/api/liquidity/bridge", async (req, res) => {
    const { amount, destination, recipient } = req.body;
    const result = await unifiedController.executeUnifiedTransfer(amount, destination, recipient);
    res.json(result);
  });

  app.get("/api/tx/status/:hash", async (req, res) => {
    const status = await txMonitor.waitForFinality(req.params.hash);
    res.json(status);
  });

  app.post("/api/wallet/create", async (req, res) => {
    // In production, this would call Circle Programmable Wallets API
    console.log("Mock: Creating Circle Programmable Wallet for user");
    res.json({
      walletId: "circle-wallet-" + Math.random().toString(36).substring(7),
      address: "0x" + Math.random().toString(16).substring(2, 42),
      status: "creating"
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ArcVantage Server running on http://localhost:${PORT}`);
  });
}

startServer();
