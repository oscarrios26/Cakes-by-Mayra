import mongoose, { Schema, Document, Model } from "mongoose";

export interface Admin extends Document {
  username: string;
  password: string;
}

const AdminSchema: Schema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false, 
    },
  },
  { timestamps: true }
);

const Admin: Model<Admin> = mongoose.models.Admin || mongoose.model<Admin>("Admin", AdminSchema);

export default Admin;
