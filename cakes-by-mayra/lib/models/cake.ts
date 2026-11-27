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
    date_needed: {
      type: String,
    },
    cake_finish: {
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


const CakeClient: Model<CakeClient> = mongoose.models["cake-client"] || mongoose.model<CakeClient>("cake-client", CakeClientSchema);

export default CakeClient;
