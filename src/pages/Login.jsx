import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Container, Card } from "react-bootstrap";
import API from "../services/api";
import toast from "react-hot-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  // const baseurl = import.meta.env.VITE_API_URL;
  // console.log("API base url:", baseurl);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Hii from handlesubmit");
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      toast.success("Login successful");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Login failed. Please check credentials.");
      //alert("Login failed. Please check credentials.");
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url('/login-bg.jpeg')`, // Make sure the image is in public/images folder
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
        <h3 className="text-center mb-4">Admin Login</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="email" className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group controlId="password" className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100">
            Login
          </Button>
          <div className="text-center mt-3">
            <a href="/forgot-password">Forgot Password?</a>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
