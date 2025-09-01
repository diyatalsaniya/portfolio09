// import dotenv from "dotenv";
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import helmet from "helmet";
// import rateLimit from "express-rate-limit";
// import path from "path";
// import { fileURLToPath } from "url";
// import contactRoutes from "./routes/contact.js";

// // -------------------------------
// // Path setup for ES modules
// // -------------------------------
// const __filename = fileURLToPath(
//     import.meta.url);
// const __dirname = path.dirname(__filename);

// // -------------------------------
// // Load env variables
// // -------------------------------
// dotenv.config();

// const MONGO_URI =
//     process.env.MONGO_URI || "mongodb://127.0.0.1:27017/diya_portfolio";
// const PORT = process.env.PORT || 5000;
// const NODE_ENV = process.env.NODE_ENV || "development";
// const FRONTEND_URL = process.env.FRONTEND_URL || "";

// // -------------------------------
// // Init express
// // -------------------------------
// const app = express();

// // Security middleware
// app.use(helmet());

// // -------------------------------
// // CORS setup
// // -------------------------------
// const allowedDevOrigins = [
//     "http://localhost:5000",
//     "http://127.0.0.1:5000",
//     "http://localhost:3000",
//     "http://127.0.0.1:3000",
// ];

// app.use(
//     cors({
//         origin: NODE_ENV === "production" ?
//             FRONTEND_URL || false :
//             (origin, callback) => {
//                 if (!origin) return callback(null, true);
//                 if (FRONTEND_URL && origin === FRONTEND_URL)
//                     return callback(null, true);
//                 if (allowedDevOrigins.includes(origin)) return callback(null, true);
//                 return callback(null, true); // allow all in dev
//             },
//         credentials: true,
//     })
// );

// // -------------------------------
// // Rate Limiter
// // -------------------------------
// const limiter = rateLimit({
//     windowMs: 15 * 60 * 1000,
//     max: 100,
//     standardHeaders: true,
//     legacyHeaders: false,
// });
// app.use(limiter);

// // -------------------------------
// // Body parser
// // -------------------------------
// app.use(express.json({ limit: "10mb" }));
// app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// // -------------------------------
// // Static Files (for serving frontend build if any)
// // -------------------------------
// app.use(express.static(path.join(__dirname, "../public")));

// // -------------------------------
// // MongoDB Connection
// // -------------------------------
// const connectDB = async() => {
//     try {
//         const conn = await mongoose.connect(MONGO_URI, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
//     } catch (error) {
//         console.error("❌ MongoDB connection error:", error.message);
//         process.exit(1);
//     }
// };
// connectDB();

// // -------------------------------
// // Routes
// // -------------------------------
// app.use("/api/contact", contactRoutes);

// // Health check
// app.get("/api/health", (req, res) => {
//     res.status(200).json({
//         status: "OK",
//         timestamp: new Date().toISOString(),
//         uptime: process.uptime(),
//     });
// });

// // -------------------------------
// // Error Handling
// // -------------------------------
// app.use((err, req, res, next) => {
//     console.error("🔥 Error:", err.message);
//     res.status(500).json({
//         error: "Internal Server Error",
//         message: NODE_ENV === "development" ? err.message : "Something went wrong!",
//     });
// });

// // 404 Handler
// app.use("*", (req, res) => {
//     res.status(404).json({ error: "Route not found" });
// });

// // -------------------------------
// // Start Server (Render needs 0.0.0.0 binding)
// // -------------------------------
// app.listen(PORT, "0.0.0.0", () => {
//     console.log(`🚀 Server running at http://0.0.0.0:${PORT}`);
//     console.log(`📱 Environment: ${NODE_ENV}`);
// });

import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import contactRoutes from "./routes/contact.js";

// -------------------------------
// Path setup for ES modules
// -------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// -------------------------------
// Load env variables
// -------------------------------
dotenv.config();

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/diya_portfolio";
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";
const FRONTEND_URL = process.env.FRONTEND_URL || "";

// -------------------------------
// Init express
// -------------------------------
const app = express();

// ✅ Helmet with full CSP config (Web3Forms, Google Fonts, FontAwesome)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        connectSrc: ["'self'", "https://api.web3forms.com"],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'",
          "'unsafe-eval'",
          "https://cdnjs.cloudflare.com",
        ],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          "https://fonts.googleapis.com",
          "https://cdnjs.cloudflare.com",
        ],
        fontSrc: [
          "'self'",
          "https://fonts.gstatic.com",
          "https://cdnjs.cloudflare.com",
          "data:",
        ],
        imgSrc: ["'self'", "data:"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  })
);

// -------------------------------
// CORS setup
// -------------------------------
const allowedDevOrigins = [
  "http://localhost:5000",
  "http://127.0.0.1:5000",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

app.use(
  cors({
    origin:
      NODE_ENV === "production"
        ? FRONTEND_URL || false
        : (origin, callback) => {
            if (!origin) return callback(null, true);
            if (FRONTEND_URL && origin === FRONTEND_URL)
              return callback(null, true);
            if (allowedDevOrigins.includes(origin)) return callback(null, true);
            return callback(null, true); // allow all in dev
          },
    credentials: true,
  })
);

// -------------------------------
// Rate Limiter
// -------------------------------
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// -------------------------------
// Body parser
// -------------------------------
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// -------------------------------
// Static Files (frontend build or public folder)
// -------------------------------
app.use(express.static(path.join(__dirname, "../public")));

// -------------------------------
// MongoDB Connection
// -------------------------------
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};
connectDB();

// -------------------------------
// Routes
// -------------------------------
app.use("/api/contact", contactRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// -------------------------------
// Error Handling
// -------------------------------
app.use((err, req, res, next) => {
  console.error("🔥 Error:", err.message);
  res.status(500).json({
    error: "Internal Server Error",
    message: NODE_ENV === "development" ? err.message : "Something went wrong!",
  });
});

// 404 Handler
app.use("*", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// -------------------------------
// Start Server
// -------------------------------
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running at http://0.0.0.0:${PORT}`);
  console.log(`📱 Environment: ${NODE_ENV}`);
});
