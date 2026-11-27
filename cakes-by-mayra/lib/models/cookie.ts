import mongoose, { Schema, Document, Model } from "mongoose";

export interface CookieClient extends Document {
  name: string;
  email: string;
  phone_number: string;
  servings: string;
  count: string;
  date_needed: string;
  delivery_method: string;
  address: string;
  s3: string[]; 
  is_open: boolean;
  is_deleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CookieClientSchema: Schema = new Schema(
  {
    name: {
      type: String,
    },
    email: {
      type: String,
      match: /.+\@.+\..+/,
    },
    phone_number: {
      type: String,
    },
    servings: {
      type: String,
    },
    count: {
      type: String,
    },
    date_needed: {
      type: String,
    },
    delivery_method: {
      type: String,
    },
    address: {
      type: String,
    },
    s3: {
      type: [String],
    },
    is_open: {
      type: Boolean,
      default: false,
    },
    is_deleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);


const CookieClient: Model<CookieClient> = mongoose.models["cookie-client"] || mongoose.model<CookieClient>("cookie-client", CookieClientSchema);

export default CookieClient;
