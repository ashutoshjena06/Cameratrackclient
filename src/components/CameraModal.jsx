// CameraModal.jsx
import { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import toast from "react-hot-toast";

const CameraModal = ({ show, handleClose, onSave, editData }) => {
  const [formData, setFormData] = useState({
    cameraId: "",
    name: "",
    location: "",
    type: "webcam",
    deviceName: "",
    audioDeviceName: "",
    streamUrl: "",
    agentUrl: "",
    streamCommand: "",
  });
  const [isChanged, setIsChanged] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData(editData);
    } else {
      setFormData({
        cameraId: "",
        name: "",
        location: "",
        type: "webcam",
        deviceName: "",
        audioDeviceName: "",
        streamUrl: "",
        agentUrl: "",
        streamCommand: "",
      });
    }
    setIsChanged(false);
  }, [editData, show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    if (editData) {
      const changed = Object.keys(editData).some(
        (key) => editData[key] !== updatedForm[key]
      );
      setIsChanged(changed);
    } else {
      const anyFilled = Object.values(updatedForm).some((val) => val.trim() !== "");
      setIsChanged(anyFilled);
    }
  };

  const handleSubmit = () => {
    onSave(formData);
    handleClose();
    toast.success(editData ? "Camera updated successfully" : "Camera added successfully");
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>{editData ? "Edit Camera" : "Add Camera"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {["cameraId", "name", "location", "type", "deviceName", "audioDeviceName", "streamUrl", "agentUrl", "streamCommand"].map((field) => (
            <Form.Group key={field} className="mb-2">
              <Form.Label>{field}</Form.Label>
              <Form.Control
                type="text"
                name={field}
                value={formData[field]}
                onChange={handleChange}
              />
            </Form.Group>
          ))}
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Cancel</Button>
        {isChanged && (
          <Button variant="primary" onClick={handleSubmit}>
            Save
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default CameraModal ;
