import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.NODE_ENV === "production"
      ? `${process.env.REACT_APP_API}`
      : "http://localhost:3000/api",
});

interface ErrorLog {
  error_message: string,
  name: string,
  email: string
}

const errorLog = async (message: ErrorLog) => {
  try {
    const response = await api.post('/error-logs/', message);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export { api, errorLog };
