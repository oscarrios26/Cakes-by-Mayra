import mongoose, { Schema, Document, Model } from "mongoose";

export interface CakeClient extends Document {
  name: string;
  email: string;
  phone_number: string;
  servings: string;
  date_needed: string;
  cake_finish: string;
  delivery_method: string;
  address: string;
  s3: string[];
  is_open: boolean;
  is_deleted: boolean;

}

const CakeClientSchema: Schema = new Schema(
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
    date_needed: {
      type: String,
      required: true,
      trim: true,
    },
    cake_finish: {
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



const CakeClient: Model<CakeClient> = mongoose.models["cake-client"] || mongoose.model<CakeClient>("cake-client", CakeClientSchema);

export default CakeClient;
