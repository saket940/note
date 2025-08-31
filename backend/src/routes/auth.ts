import { Router } from "express";
const jwt = require("jsonwebtoken");
import User from "../models/User";
const nodemailer = require("nodemailer");
import { OAuth2Client } from "google-auth-library";

const router = Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ✅ OTP Signup/Login
router.post("/send-otp", async (req, res) => {
  const { email } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  await User.updateOne({ email }, { email, otp }, { upsert: true });

  // Send OTP via email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}`
  });

  res.json({ message: "OTP sent" });
});

router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({ email });

  if (!user || user.otp !== otp) return res.status(400).json({ error: "Invalid OTP" });

  const token = jwt.sign({ id: user._id, email }, process.env.JWT_SECRET!, { expiresIn: "1h" });
  res.json({ token });
});

// ✅ Google Auth
router.post("/google", async (req, res) => {
  const { token } = req.body;
  const audi=process.env.GOOGLE_CLIENT_ID 
  const ticket = await client.verifyIdToken({ idToken: token });
  const payload = ticket.getPayload();

  let user = await User.findOne({ email: payload?.email });
  if (!user) user = await User.create({ email: payload?.email, googleId: payload?.sub });

  const jwtToken = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET!, { expiresIn: "1h" });
  res.json({ token: jwtToken });
});

export default router;
