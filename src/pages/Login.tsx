import axios from "axios";
import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

const API = "http://localhost:5000/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");

  const sendOtp = async () => {
    try {
      await axios.post(`${API}/auth/send-otp`, { email });
      setStep("otp");
    } catch (err) {
      alert("Failed to send OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const { data } = await axios.post(`${API}/auth/verify-otp`, { email, otp });
      localStorage.setItem("token", data.token);
      window.location.href = "/welcome";
    } catch (err) {
      alert("Invalid OTP");
    }
  };

  const handleGoogle = async (cred: any) => {
    try {
      const { data } = await axios.post(`${API}/auth/google`, { token: cred.credential });
      localStorage.setItem("token", data.token);
      window.location.href = "/welcome";
    } catch (err) {
      alert("Google login failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-xl font-bold">Login / Signup</h1>

      {step === "email" && (
        <div className="flex flex-col gap-2">
          <input
            className="border p-2 rounded"
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="bg-blue-500 text-white p-2 rounded" onClick={sendOtp}>
            Send OTP
          </button>
        </div>
      )}

      {step === "otp" && (
        <div className="flex flex-col gap-2">
          <input
            className="border p-2 rounded"
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button className="bg-green-500 text-white p-2 rounded" onClick={verifyOtp}>
            Verify OTP
          </button>
        </div>
      )}

      <div className="mt-4">
        <GoogleLogin
          onSuccess={handleGoogle}
          onError={() => alert("Google Login Failed")}
        />
      </div>
    </div>
  );
};

export default Login;
