import { useEffect, useState } from "react";
import { Table, Button, Container, Form, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import BackButton from "../components/BackButton";
import Swal from "sweetalert2";

const AllCameras = () => {
  const [cameras, setCameras] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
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

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This camera will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await API.delete(`/cameras/${id}`);
        toast.success("Camera deleted successfully");
        fetchCameras();
      } catch (err) {
        toast.error("Failed to delete camera");
        console.error("Delete error", err);
      }
    }
  };

  const handleSearch = async (query) => {
    console.log("query", query);
    setSearchQuery(query);
    if (!query) {
      fetchCameras();
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const res = await API.get(`/cameras/search?query=${query}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCameras(res.data);
    } catch (err) {
      console.error("Search failed", err);
      toast.error("Search failed");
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
      <h3 className="mb-3">📄 All Cameras</h3>
      <BackButton />

      <Row className="mb-3">
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder="🔍 Search by ID, name, location, type..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </Col>
      </Row>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Camera ID</th>
            <th>Name</th>
            <th>Location</th>
            <th>Status</th>
            <th>Stream URL</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cameras.map((cam) => (
            <tr key={cam._id}>
              <td>{cam.cameraId}</td>
              <td>{cam.name}</td>
              <td>{cam.location}</td>
              <td>{cam.status}</td>
              <td style={{ maxWidth: "200px", wordBreak: "break-all" }}>
                {cam.streamUrl}
              </td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => navigate(`/edit-camera/${cam._id}`)}
                  className="me-2"
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(cam._id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
    </div>
  );
};

export default AllCameras;
