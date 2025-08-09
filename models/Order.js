import {model, Schema} from "mongoose";

const orderSchema = new Schema({
	courses: [
		{
			course: {
				type: Object,
				required: true
			},
			count: {
        type: Number,
        required: true
      }
		}
	],
	user: {
		name: String,
		userId: {
			type: Schema.Types.ObjectId,
      required: true,
			ref: 'Users'
		}
  },
	date: {
		type: Date,
		default: Date.now
	}
});

export default model("Orders", orderSchema);