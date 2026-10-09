import mongoose from "mongoose";
const Schema = mongoose.Schema;

const CookieClient = new Schema(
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

export default mongoose.model("cookie-client", CookieClient);
