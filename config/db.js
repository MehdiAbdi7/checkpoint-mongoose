import mongoose from "mongoose";
import dns from "node:dns";

// Force Node à utiliser le DNS de Google plutôt que le DNS système,
// qui ne supporte pas correctement les requêtes SRV utilisées par Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Affiche chaque requête Mongoose dans la console, mais seulement en dev
mongoose.set("debug", process.env.NODE_ENV !== "production");

// Refuse les champs non définis dans le schéma lors des requêtes
mongoose.set("strictQuery", true);

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: process.env.MONGODB_DB_NAME,
      maxPoolSize: 10,
    });
    console.log("MongoDB connecté");
  } catch (error) {
    console.error("Erreur de connexion MongoDB :", error.message);
    process.exit(1);
  }
}

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB déconnecté");
});

mongoose.connection.on("error", (err) => {
  console.error("Erreur MongoDB :", err.message);
});
