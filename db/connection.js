import mongoose from "mongoose";
import { mongodbErrorLog } from "../controllers/admin.js";

export const MONGODB_URI =
  process.env.PROD_MONGODB || "mongodb://127.0.0.1:27017/cakes-by-mayra";

mongoose.set("returnOriginal", false);

mongoose
  .connect(MONGODB_URI)
  .catch((error) =>
    mongodbErrorLog(`Error connecting to MongoDB: ${error.message}`)
  );

mongoose.connection.on("disconnected", () =>
  mongodbErrorLog("Disconnected from MongoDB! ")
);

mongoose.connection.on("error", (error) =>
  mongodbErrorLog(`MongoDB connection error: ${error} `)
);

export default mongoose.connection;
