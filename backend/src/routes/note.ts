import { Router } from "express";
import Note from "../models/Note";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/", authMiddleware, async (req, res) => {
  const { text } = req.body;
  const userId = (req as any).user.id;
  const note = await Note.create({ userId, text });
  res.json(note);
});

router.get("/", authMiddleware, async (req, res) => {
  const userId = (req as any).user.id;
  const notes = await Note.find({ userId });
  res.json(notes);
});

router.delete("/:id", authMiddleware, async (req, res) => {
  const { id } = req.params;
  const userId = (req as any).user.id;
  await Note.findOneAndDelete({ _id: id, userId });
  res.json({ message: "Deleted" });
});

export default router;
