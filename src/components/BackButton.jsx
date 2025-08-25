// components/BackButton.jsx
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import { ArrowLeft } from "react-bootstrap-icons";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <Button
      variant="secondary"
      className="mb-3"
      onClick={() => navigate(-1)}
    >
      <ArrowLeft className="me-2" />
      Back
    </Button>
  );
};

export default BackButton;
