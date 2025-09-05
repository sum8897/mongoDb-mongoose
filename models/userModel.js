import mongoose from "mongoose";
import userSchema from "../schema/userSchema.js";

const userModel = mongoose.model("users", userSchema);// user is collection name in DB
export default userModel;