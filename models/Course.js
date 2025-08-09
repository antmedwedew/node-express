import {model, Schema} from "mongoose";

const courseSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  img: {
    type: String,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'Users'
  }
});

courseSchema.method('toClient', function () {
  const course = this.toObject();

  course.id = course._id;
  delete course._id;

  return course;
})

export default model("Courses", courseSchema);