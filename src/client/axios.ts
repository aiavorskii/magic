import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:2567"
});

export default instance;