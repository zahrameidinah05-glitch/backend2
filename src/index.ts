import express from "express";
import cors from "cors";

import eventRoutes from "./routes/eventRoute.js";
import categoryRoutes from "./routes/categoryRoute.js";
import pembicaraRoutes from "./routes/pembicaraRoute.js";

const app = express();

// ======================================
// MIDDLEWARE
// ======================================

// CORS
// Ganti bagian ini di src/index.ts
app.use(
  cors({
    origin: [
      "http://localhost:5173",            // Untuk pengembangan lokal
      "https://fe-uts.vercel.app"         // URL Frontend Vercel Anda
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// PARSE JSON
app.use(express.json());

// ======================================
// ROOT ROUTE
// ======================================

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Backend Invofest Live on Vercel 🚀",
  });
});

// ======================================
// API ROUTES
// ======================================

app.use("/events", eventRoutes);

app.use("/categories", categoryRoutes);

app.use("/pembicara", pembicaraRoutes);

// ======================================
// 404 HANDLER
// ======================================

app.use((req, res) => {
  res.status(404).json({
    message: "Route tidak ditemukan",
  });
});

// ======================================
// LOCAL SERVER
// ======================================

if (process.env.NODE_ENV !== "production") {
  const port = 3000;

  app.listen(port, () => {
    console.log(
      `Server berjalan di http://localhost:${port}`
    );
  });
}

// ======================================
// EXPORT APP FOR VERCEL
// ======================================

export default app;