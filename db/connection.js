import mongoose from "mongoose";

export const MONGODB_URI =
  process.env.PROD_MONGODB || "mongodb://127.0.0.1:27017/cakes-by-mayra";

mongoose.set("returnOriginal", 'after');

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (error) {
    process.exit(1);
  }
}
connectDB();

export default mongoose.connection;
