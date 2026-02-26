import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

// Load environment variables securely
dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 8000;

// ==========================================
// 1. GLOBAL MIDDLEWARE & SECURITY
// ==========================================

// Helmet secures Express apps by setting various HTTP headers (e.g., X-XSS-Protection)
app.use(helmet());

// CORS ensures only our specific Next.js frontend can make requests to this API
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true, // Required for secure cookies/sessions later
  })
);

// Body Parser allows the API to read incoming JSON payloads from the frontend
app.use(express.json());

// ==========================================
// 2. CORE ROUTES
// ==========================================

// Health Check Endpoint: Used by hosting providers (like AWS or Vercel) to ensure the API is alive
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "success",
    message: "ShaadiPassport API is securely running and ready to process marketplace transactions.",
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// 3. GLOBAL ERROR HANDLER
// ==========================================

// This acts as a safety net. Any unhandled error in our routes will fall down to this middleware.
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(`🚨 [ERROR] ${req.method} ${req.url} >>`, err.message || err);

  // In production, we hide the actual error message to prevent leaking database architecture to hackers
  const message =
    process.env.NODE_ENV === "production"
      ? "An unexpected internal server error occurred."
      : err.message || "Internal Server Error";

  res.status(err.status || 500).json({
    status: "error",
    message,
  });
});

// ==========================================
// 4. SERVER INITIALIZATION
// ==========================================

app.listen(PORT, () => {
  console.log(`\n=========================================`);
  console.log(`🚀 [SERVER] API is live on http://localhost:${PORT}`);
  console.log(`🛡️  [SECURITY] Helmet & Strict CORS are active.`);
  console.log(`=========================================\n`);
});