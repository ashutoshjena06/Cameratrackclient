import { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../services/api";
import BackButton from "../components/BackButton";

const AddCamera = () => {
  const [formData, setFormData] = useState({
    cameraId: "",
    name: "",
    location: "",
    streamUrl: "",
    streamCommand: "",
    type: "webcam",
    deviceName: "",
    audioDeviceName: "",
    status: "Active",
  });

  const [isChanged, setIsChanged] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setIsChanged(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await API.post("/cameras", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Camera added successfully");
      navigate("/all-cameras");
    } catch (error) {
      toast.error("Failed to add camera");
      console.error("Add error", error);
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url('/img1.jpeg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        paddingTop: "60px",
      }}
    >
      <Container>
        <BackButton />
        <Form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            padding: "30px",
            borderRadius: "12px",
            backdropFilter: "blur(10px)",
            color: "white",
          }}
        >
          <h3 className="mb-4 text-white text-center">Add New Camera</h3>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Camera ID</Form.Label>
                <Form.Control
                  type="text"
                  name="cameraId"
                  value={formData.cameraId}
                  onChange={handleChange}
                  placeholder="Enter Camera ID"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter Camera Name"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Location</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter Location"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Type</Form.Label>
                <Form.Select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="webcam">Webcam</option>
                  <option value="ip">IP</option>
                </Form.Select>
              </Form.Group>
            </Col>
            {formData.type === "webcam" && (
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Device Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="deviceName"
                    value={formData.deviceName}
                    onChange={handleChange}
                    placeholder="Enter Device Name"
                    required
                  />
                </Form.Group>
              </Col>
            )}
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Audio Device Name</Form.Label>
                <Form.Control
                  type="text"
                  name="audioDeviceName"
                  value={formData.audioDeviceName}
                  onChange={handleChange}
                  placeholder="Optional"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Stream URL</Form.Label>
                <Form.Control
                  type="text"
                  name="streamUrl"
                  value={formData.streamUrl}
                  onChange={handleChange}
                  placeholder="Enter Stream URL"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Stream Command</Form.Label>
                <Form.Control
                  type="text"
                  name="streamCommand"
                  value={formData.streamCommand}
                  onChange={handleChange}
                  placeholder="Enter FFmpeg command"
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          <div className="text-center">
            <Button
              type="submit"
              variant="light"
              disabled={!isChanged}
              style={{ minWidth: "150px" }}
            >
              Add Camera
            </Button>
          </div>
        </Form>
      </Container>
    </div>
  );
};

export default AddCamera;
