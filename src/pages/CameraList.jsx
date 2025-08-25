//CameraList.jsx
import { useEffect, useState } from "react";
import { Container, Row, Col, Dropdown, ButtonGroup } from "react-bootstrap";
import API from "../services/api";
import CameraCard from "../components/CameraCard";
import { useNavigate } from "react-router-dom";

const CameraList = () => {
  const [cameras, setCameras] = useState([]);
  const navigate = useNavigate();

  const fetchCameras = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/cameras", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCameras(res.data);
    } catch (err) {
      console.error("Error loading cameras", err);
    }
  };

  const handleToggleCamera = async (id, currentStatus) => {
    try {
      const endpoint =
        currentStatus === "Active"
          ? `/cameras/stop/${id}`
          : `/cameras/start/${id}`;

      await API.post(endpoint);
      fetchCameras(); // Refresh
    } catch (err) {
      console.error("Failed to toggle camera", err);
    }
  };

  useEffect(() => {
    fetchCameras();
  }, []);

  return (
    <div style={{
      backgroundImage: `url('/img1.jpeg')`, // Make sure the image is in public/images folder
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4 ">
        <h3>📷 All Cameras</h3>
        <Dropdown as={ButtonGroup} align="end">
          <Dropdown.Toggle variant="secondary" id="dropdown-camera-actions">
            Camera Actions
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item onClick={() => navigate("/add-camera")}>Add Camera</Dropdown.Item>
            <Dropdown.Item onClick={() => navigate("/all-cameras")}>All Cameras</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>

      <Row>
        {cameras.map((cam) => (
          <Col md={4} key={cam._id}>
            <CameraCard cam={cam} onToggleCamera={handleToggleCamera} />
          </Col>
        ))}
      </Row>
    </Container>
    </div>
  );
};

export default CameraList;
