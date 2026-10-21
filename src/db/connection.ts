import mongoose from "mongoose";

export const MONGODB_URI =
  process.env.PROD_MONGODB || "mongodb://127.0.0.1:27017/cakes-by-mayra";

mongoose.set("returnOriginal", false);

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (error) {
    console.error("Database connection failure:", error);
    process.exit(1);
  }
}

connectDB();

export default mongoose.connection;
