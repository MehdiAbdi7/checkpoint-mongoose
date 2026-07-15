import "dotenv/config";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import personRoutes from "./routes/personRoutes.js";

const startServer = async () => {
  await connectDB();

  const app = express();

  app.use(helmet());
  app.use(express.json());
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 100,
    }),
  );

  app.use("/api/people", personRoutes);

  app.get("/", (req, res) => {
    res.send("Checkpoint Mongoose - serveur actif");
  });

  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Erreur serveur interne" });
  });

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
};

startServer();
