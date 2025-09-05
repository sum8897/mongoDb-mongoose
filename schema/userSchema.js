import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  age: { type: Number },
  mobile: { type: Number },

  contact: { type: Number },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
export default userSchema;
