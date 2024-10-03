import mongoose from "mongoose";
const Schema = mongoose.Schema;

const CakeClient = new Schema(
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

export default mongoose.model("cake-client", CakeClient);
