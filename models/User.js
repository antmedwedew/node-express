import {model, Schema} from "mongoose";

const userSchema = new Schema({
	email: {
		type: String,
		required: true
	},
	name: {
		type: String,
		required: true
	},
	password: {
		type: String,
		required: true
	},
	cart: {
		items: [
			{
        courseId: {
          type: Schema.Types.ObjectId,
					required: true,
					ref: "Courses",
        },
        count: {
          type: Number,
          required: true,
					default: 1,
        },
      },
		]
	},
});

userSchema.methods.addToCart = async function (course) {
	const items = [...this.cart.items];
	const index = items.findIndex(item => item.courseId.toString() === course.id.toString());

	if (index !== -1) {
		// add count
		items[index].count = items[index].count + 1;
	} else {
		// add
		items.push({
      courseId: course.id,
      count: 1,
    });
	}

	this.cart = {items};
	return this.save();
}

userSchema.methods.removeFromCart = async function (id) {
	const items = [...this.cart.items];
	const index = items.findIndex(item => item.courseId.toString() === id.toString());

	if (items[index].count === 1) {
		// remove
    items.splice(index, 1);
	} else {
		// update count
    items[index].count--;
	}

	this.cart = {items};
	return this.save();
}

userSchema.methods.clearCart = async function () {
  this.cart = {items: []};
  return this.save();
}

export default model("Users", userSchema);