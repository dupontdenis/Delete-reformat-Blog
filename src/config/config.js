import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

/**
 * Application Configuration
 * Centralizes all config settings from environment variables
 */
const config = {
  // Environment settings
  env: process.env.NODE_ENV || "development",
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",

  // Server configuration
  port: parseInt(process.env.PORT, 10) || 4000,

  // Database configuration
  db: {
    uri: process.env.MONGODB_URI || "mongodb://localhost/my_blog",
    name: process.env.DB_NAME || "my_blog",
  },

  // Application information
  app: {
    name: process.env.APP_NAME || "My Blog",
  },
};

export default config;
