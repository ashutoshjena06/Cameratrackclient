import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Card } from "react-bootstrap";
import API from "../services/api";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1 = email, 2 = otp, 3 = reset password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  // Step 1: Request OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      await API.post("http://localhost:3002/api/auth/forgot-password", {
        email,
      });
      toast.success("OTP sent to your email!");
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      await API.post("http://localhost:3002/api/auth/verify-otp", {
        email,
        otp,
      });
      toast.success("OTP verified, please set new password");
      setStep(3);
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
    }
  };

  // Step 3: Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      await API.post("auth/reset-password", {
        email,
        otp,
        newPassword,
      });
      toast.success("Password reset successful! Please login.");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url('/login-bg.jpeg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card
        style={{ width: "25rem", backdropFilter: "blur(8px)" }}
        className="p-4 shadow bg-white bg-opacity-75"
      >
        <h3 className="text-center mb-4">Forgot Password</h3>

        {step === 1 && (
          <Form onSubmit={handleSendOtp}>
            <Form.Group controlId="email" className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100">
              Send OTP
            </Button>
          </Form>
        )}

        {step === 2 && (
          <Form onSubmit={handleVerifyOtp}>
            <Form.Group controlId="otp" className="mb-3">
              <Form.Label>Enter OTP</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter OTP sent to email"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary" className="w-100">
              Verify OTP
            </Button>
          </Form>
        )}

        {step === 3 && (
          <Form onSubmit={handleResetPassword}>
            <Form.Group controlId="newPassword" className="mb-3">
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" variant="success" className="w-100">
              Update Password
            </Button>
          </Form>
        )}

        <div className="text-center mt-3">
          <a href="/">Back to Login</a>
        </div>
      </Card>
    </div>
  );
};

export default ForgotPassword;
