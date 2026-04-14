import axios from "axios"


export const api = axios.create({
    baseURL: 'http://localhost:8080/',
    timeout:1000,
    headers: {'X-Custom-Header': 'foobar'}
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("access-token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        console.log("Request config: ", config);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);