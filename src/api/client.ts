import axios from "axios";

export const BASE_API = "";

const apiClient = axios.create({
	baseURL: BASE_API,
	headers: {
		"Content-Type": "application/json",
	},
	timeout: 10000, // 10 seconds
});

apiClient.interceptors.response.use(
	(response) => response,
	(error) => {
		return Promise.reject(error);
	}
);

export default apiClient;
