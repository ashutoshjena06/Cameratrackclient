// App.js
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import CameraDetails from "./pages/CameraDetails";
import CameraList from "./pages/CameraList";
import Recordings from "./pages/Recordings";
import Header from "./components/Header";
import AllCameras from "./pages/AllCameras";
import AddCamera from "./pages/AddCamera";
import EditCamera from "./pages/EditCamera";
import { Toaster } from "react-hot-toast";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  return (
    <>
      <Toaster position="top-right" reverseOrder={true} />
      {!isLoginPage && <Header />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cameras" element={<CameraList />} />
        <Route path="/camera/:id" element={<CameraDetails />} />
        <Route path="/recordings" element={<Recordings />} />
        <Route path="/all-cameras" element={<AllCameras />} />
        <Route path="/add-camera" element={<AddCamera />} />
        <Route path="/edit-camera/:id" element={<EditCamera />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
