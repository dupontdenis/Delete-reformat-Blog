import mongoose from "mongoose";

export async function connectMongo(uri, dbName) {
  if (!uri) throw new Error("MONGODB_URI is required");

  const options = {
    dbName: dbName || "my_blog",
  };

  try {
    await mongoose.connect(uri, options);
    return mongoose.connection;
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}
