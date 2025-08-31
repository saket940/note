import { Schema, model } from "mongoose";

const noteSchema = new Schema({
  userId: { type: String, required: true },
  text: { type: String, required: true }
}, { timestamps: true });

export default model("Note", noteSchema);
