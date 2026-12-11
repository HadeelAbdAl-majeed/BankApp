import axios from "axios";

// Create a customized Axios instance
const api = axios.create({
    baseURL: "http://localhost:3001",
});

export default api;