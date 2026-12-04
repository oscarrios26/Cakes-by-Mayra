import mongoose, { Connection } from "mongoose";

export const MONGODB_URI = process.env.PROD_MONGODB || "mongodb://127.0.0.1:27017/cakes-by-mayra";

mongoose.set("returnDocument", 'after');

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function dbConnect(): Promise<Connection> {

  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached!.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((m) => m.connection);
  }

  try {
    cached!.conn = await cached!.promise;
  } catch (error) {
    cached!.promise = null; 
    throw new Error("Database connection failed"); 
  }

  return cached!.conn;
}
