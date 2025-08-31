import { Schema, model } from "mongoose";

const userSchema = new Schema({
  email: { type: String, required: true, unique: true },
  googleId: { type: String },
  otp: { type: String },
});

export default model("User", userSchema);
