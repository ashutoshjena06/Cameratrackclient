import axios from "axios";

const API = axios.create({
  baseURL: "https://cameratrackserver.onrender.com/api",
});

export default API;
