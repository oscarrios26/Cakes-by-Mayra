import mongoose from "mongoose";
const Schema = mongoose.Schema;

const ErrorLogs = new Schema(
  {
    error_message: {
      type: String,
    },
    name: {
      type: String,
    },
    email: {
      type: String,
      match: /.+\@.+\..+/,
    },
  },
  { timestamps: true }
);

export default mongoose.model("ErrorLogs", ErrorLogs);