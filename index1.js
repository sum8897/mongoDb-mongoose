import express from "express";
import mongoose from "mongoose";
const app = express();

mongoose
  .connect(
    "mongodb+srv://ashishchaurasiya611_db_user:FUHOiO2DYRPnAEiz@cluster0.qkw5wkv.mongodb.net/",
    { dbName: "NodeJsProject" }
  )
  .then(() => console.log("MongoDB connected..."))
  .catch((error) => console.log("Server Error... " + error));

async function dbConncetion() {
  const schema = mongoose.Schema({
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
  const userModel = mongoose.model("users", schema);
  const result = await userModel.find();
  console.log(result);
}
app.get("/", (req, resp) => {
  resp.send("data found");
});
dbConncetion();
app.listen(3200);
