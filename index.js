import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import userModel from "./models/userModel.js";


const app = express();
app.use(cors);
app.use(express.json());
mongoose
  .connect(
    "mongodb+srv://ashishchaurasiya611_db_user:FUHOiO2DYRPnAEiz@cluster0.qkw5wkv.mongodb.net/",
    { dbName: "NodeJsProject" }
  )
  .then(() => console.log("MongoDB connected..."))
  .catch((error) => console.log("Server Error... " + error));

app.get("/", async (req, resp) => {
  const userDataList = await userModel.find();
  console.log(userDataList);
  resp.send({ userDataList });
});

app.post("/save", async (req, resp) => {
  try {
    const userData = await userModel.create(req.body);

    resp.send({
      message: "data saved successfully.",
      status: true,
      success: true,
      data: userData,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return resp.status(400).send({
        message: "Validation failed",
        status: false,
        success: false,
        errors: Object.keys(err.errors).map((field) => ({
          field,
          message: err.errors[field].message,
        })),
      });
    }
    resp.status(500).send({
      message: "Internal server error",
      status: false,
      success: false,
      error: err.message,
    });
  }
});
app.put("/userUpdate/:id", async (req, resp) => {
  try {
    const id = req.params.id;
    const userData = await userModel.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!userData) {
      return resp.status(404).send({
        message: "User not found",
        status: false,
        success: false,
        error: true,
      });
    }
    resp.send({
      message: "data updated successfully.",
      status: true,
      success: true,
      data: userData,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return resp.status(400).send({
        message: "Validation failed",
        status: false,
        success: false,
        errors: Object.keys(err.errors).map((field) => ({
          field,
          message: err.errors[field].message,
        })),
      });
    }
    resp.status(500).send({
      message: "Internal server error",
      status: false,
      success: false,
      error: err.message,
    });
  }
});

app.delete("/userDelete/:id", async (req, resp) => {
  try {
    const id = req.params.id;

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return resp.status(400).send({
        message: "Invalid user ID",
        status: false,
        success: false,
        error: true,
      });
    }

    const deletedUser = await userModel.findByIdAndDelete(id);

    if (!deletedUser) {
      return resp.status(404).send({
        message: "User not found",
        status: false,
        success: false,
        error: true,
      });
    }

    resp.send({
      message: "User deleted successfully.",
      status: true,
      success: true,
      data: deletedUser,
    });

  } catch (err) {
    console.error("Delete error:", err);

    resp.status(500).send({
      message: "Internal server error",
      status: false,
      success: false,
      error: err.message,
    });
  }
});
app.listen(3200);
