import express from "express";
import config from "./src/config/config.js";
import { connectMongo } from "./src/db.mjs";
import routes from "./src/routes/routes.js";

const app = express();

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * VIEW ENGINE SETUP
 * ═══════════════════════════════════════════════════════════════════════════
 */
app.set("view engine", "ejs");
app.set("views", "./src/views");

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * MIDDLEWARE
 * ═══════════════════════════════════════════════════════════════════════════
 */
app.use(express.static("public")); // Serve static files
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form data

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * DATABASE CONNECTION
 * ═══════════════════════════════════════════════════════════════════════════
 */
try {
  await connectMongo(config.db.uri, config.db.name);
  console.log(`✓ Connected to MongoDB successfully (${config.db.name})`);
} catch (error) {
  console.error("✗ Failed to connect to MongoDB:", error);
  process.exit(1);
}

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * ROUTES
 * ═══════════════════════════════════════════════════════════════════════════
 */
app.use("/", routes);

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * START SERVER
 * ═══════════════════════════════════════════════════════════════════════════
 */
app.listen(config.port, () => {
  console.log(
    `✓ ${config.app.name} is running on http://localhost:${config.port}`
  );
  console.log(`✓ Environment: ${config.env}`);
});
