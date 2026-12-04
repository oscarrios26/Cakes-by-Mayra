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
}


const CookieClientSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /.+\@.+\..+/,
    },
    phone_number: {
      type: String,
      required: true,
      trim: true,
    },
    servings: {
      type: String,
      required: true,
      trim: true,
    },
    count: {
      type: String,
      required: true,
      trim: true,
    },
    date_needed: {
      type: String,
      required: true,
      trim: true,
    },
    delivery_method: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    s3: {
      type: [String],
      default: [],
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
