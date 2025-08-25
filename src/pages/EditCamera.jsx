import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Row, Col } from "react-bootstrap";
import toast from "react-hot-toast";
import API from "../services/api";
import BackButton from "../components/BackButton";
import "../App.css"; // Make sure to import the CSS with transparent-input class

const EditCamera = () => {
  const { id } = useParams();
  const navigate = useNavigate();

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

  const [originalData, setOriginalData] = useState(null);
  const [isChanged, setIsChanged] = useState(false);

  useEffect(() => {
    const fetchCamera = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/cameras/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFormData(res.data);
        setOriginalData(res.data);
      } catch (error) {
        toast.error("Failed to load camera data");
      }
    };
    fetchCamera();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);
    setIsChanged(JSON.stringify(updatedForm) !== JSON.stringify(originalData));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await API.put(`/cameras/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Camera updated successfully");
      navigate("/all-cameras");
    } catch (error) {
      toast.error("Failed to update camera");
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url('/img1.jpeg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container>
        <BackButton />
        <Card style={{ background: "transparent", border: "none" }}>
          <Card.Body
            style={{
              background: "rgba(0,0,0,0.5)",
              borderRadius: "16px",
              backdropFilter: "blur(6px)",
              padding: "25px",
              color: "white",
            }}
          >
            <Card.Title>Edit Camera</Card.Title>
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Camera ID</Form.Label>
                    <Form.Control
                      className="transparent-input"
                      type="text"
                      name="cameraId"
                      value={formData.cameraId}
                      disabled
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      className="transparent-input"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Location</Form.Label>
                    <Form.Control
                      className="transparent-input"
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Type</Form.Label>
                    <Form.Select
                      className="transparent-input"
                      name="type"
                      value={formData.type}
                      disabled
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
                        className="transparent-input"
                        type="text"
                        name="deviceName"
                        value={formData.deviceName}
                        disabled
                      />
                    </Form.Group>
                  </Col>
                )}
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Audio Device Name</Form.Label>
                    <Form.Control
                      className="transparent-input"
                      type="text"
                      name="audioDeviceName"
                      value={formData.audioDeviceName}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Status</Form.Label>
                    <Form.Select
                      className="transparent-input"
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
                      className="transparent-input"
                      type="text"
                      name="streamUrl"
                      value={formData.streamUrl}
                      disabled
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="mb-3">
                    <Form.Label>Stream Command</Form.Label>
                    <Form.Control
                      className="transparent-input"
                      type="text"
                      name="streamCommand"
                      value={formData.streamCommand}
                      disabled
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Button
                type="submit"
                style={{ backgroundColor: "rgba(0, 123, 255, 0.8)", border: "none" }}
                disabled={!isChanged}
              >
                Save Changes
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default EditCamera;
