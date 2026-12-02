import axios from "axios";

const api = axios.create({
    baseURL: "/api",
});

const getToken = (): Promise<string | null> => {
    return new Promise((resolve) => {
        if (typeof window === "undefined") {
            resolve(null);
            return;
        }
        const token = localStorage.getItem("token");
        resolve(token ? `Bearer ${token}` : null);
    });
};

api.interceptors.request.use(
    async function (config) {
        const authHeader = await getToken();
        if (authHeader) {
            config.headers["Authorization"] = authHeader;
        }
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
);

export default api;
