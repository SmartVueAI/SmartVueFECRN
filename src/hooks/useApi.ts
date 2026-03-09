import { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/client";

import { logout } from "../store/features/userSlice";
import { useAppDispatch, useAppSelector } from "./storeHook";

interface ApiState<T> {
	data: T | null;
	loading: boolean;
	error: string | null;
}

interface ApiMethods<T> {
	request: (
		config: AxiosRequestConfig
	) => Promise<AxiosResponse<T> | undefined>;
	get: (
		url: string,
		config?: AxiosRequestConfig
	) => Promise<AxiosResponse<T> | undefined>;
	post: <D>(
		url: string,
		data?: D,
		config?: AxiosRequestConfig
	) => Promise<AxiosResponse<T> | undefined>;
	put: <D>(
		url: string,
		data?: D,
		config?: AxiosRequestConfig
	) => Promise<AxiosResponse<T> | undefined>;
	patch: <D>(
		url: string,
		data?: D,
		config?: AxiosRequestConfig
	) => Promise<AxiosResponse<T> | undefined>;
	delete: (
		url: string,
		config?: AxiosRequestConfig
	) => Promise<AxiosResponse<T> | undefined>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useApi<T = any>(): ApiState<T> & ApiMethods<T> {
	const user = useAppSelector((state) => state.user.user);
	const navigate = useNavigate();
	const dispatch = useAppDispatch();
	const [state, setState] = useState<ApiState<T>>({
		data: null,
		loading: false,
		error: null,
	});

	const handleRequest = async <R>(
		requestFn: (config: AxiosRequestConfig) => Promise<AxiosResponse<R>>,
		config?: AxiosRequestConfig
	): Promise<AxiosResponse<R> | undefined> => {
		try {
			setState((prev) => ({ ...prev, loading: true, error: null }));

			// Add authorization header if user has a token
			const authConfig: AxiosRequestConfig = { ...config };
			if (user?.token) {
				authConfig.headers = {
					...authConfig.headers,
					Authorization: `Bearer ${user.token}`,
				};
			}

			const response = await requestFn(authConfig);
			setState({
				data: response.data as unknown as T,
				loading: false,
				error: null,
			});

			return response;
		} catch (error) {
			const axiosError = error as AxiosError;
			const errorMessage =
				(axiosError.response?.data as { remark?: string })?.remark ||
				axiosError.message ||
				"Something went wrong";

			setState((prev) => ({ ...prev, loading: false, error: errorMessage }));

			// Handle unauthorized error (401)
			if (axiosError.response?.status === 401) {
				toast.error("Session expired. Please login again.");
				dispatch(logout());
				navigate("/login");
			}

			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			return axiosError.response as any;
		}
	};

	const request = (config: AxiosRequestConfig) =>
		handleRequest((authConfig) =>
			apiClient.request<T>({ ...config, ...authConfig })
		);

	const get = (url: string, config?: AxiosRequestConfig) =>
		handleRequest((authConfig) => apiClient.get<T>(url, authConfig), config);

	const post = <D>(url: string, data?: D, config?: AxiosRequestConfig) =>
		handleRequest(
			(authConfig) => apiClient.post<T>(url, data, authConfig),
			config
		);

	const put = <D>(url: string, data?: D, config?: AxiosRequestConfig) =>
		handleRequest(
			(authConfig) => apiClient.put<T>(url, data, authConfig),
			config
		);

	const patch = <D>(url: string, data?: D, config?: AxiosRequestConfig) =>
		handleRequest(
			(authConfig) => apiClient.patch<T>(url, data, authConfig),
			config
		);

	const remove = (url: string, config?: AxiosRequestConfig) =>
		handleRequest((authConfig) => apiClient.delete<T>(url, authConfig), config);

	return {
		...state,
		request,
		get,
		post,
		put,
		patch,
		delete: remove,
	};
}
