import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_API } from "../../api/client";
import type { User } from "../../types/user";

// User state interface
interface UserState {
	user: User;
	loading: boolean;
	error: string | null;
}

// Function to load user data from localStorage
export const loadUserFromStorage = (): UserState => {
	try {
		const userData = localStorage.getItem("userData");
		if (userData) {
			const parsedData = JSON.parse(userData);
			return {
				user: parsedData.user || null,
				loading: false,
				error: null,
			};
		}
	} catch (error) {
		console.error("Failed to load user data from localStorage:", error);
	}

	return {
		user: null,
		loading: false,
		error: null,
	};
};

// Initialize state from localStorage
const initialState: UserState = loadUserFromStorage();

// Interface for login credentials
interface LoginCredentials {
	email: string;
	password: string;
}

// Async thunk to handle login
export const loginUser = createAsyncThunk(
	"user/loginUser",
	async (credentials: LoginCredentials, { rejectWithValue }) => {
		const options = {
			method: "POST",
			url: BASE_API + "/Auth/v1.0/Login",
			headers: { "Content-Type": "application/json" },
			data: credentials,
		};

		try {
			const { data } = await axios.request(options);

			if (data.isSuccessful === false) {
				return rejectWithValue(data.remark);
			}

			return data.data;
		} catch (err) {
			if (axios.isAxiosError(err)) {
				if (err.code === "ECONNABORTED") {
					return rejectWithValue("Request timed out");
				}
				const errorMessage = err.response?.data?.remark || err.message;
				return rejectWithValue(errorMessage);
			} else {
				return rejectWithValue("An unexpected error occurred");
			}
		}
	}
);

// User slice
const userSlice = createSlice({
	name: "user",
	initialState,
	reducers: {
		logout: (state) => {
			state.user = null;
			state.loading = false;
			state.error = null;
			localStorage.removeItem("userData");
		},
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			// Login cases
			.addCase(loginUser.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(loginUser.fulfilled, (state, action) => {
				state.loading = false;
				state.user = action.payload;
				state.error = null;
				localStorage.setItem(
					"userData",
					JSON.stringify({ user: action.payload })
				);
			})
			.addCase(loginUser.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			});
	},
});

export const { logout, clearError } = userSlice.actions;

export default userSlice.reducer;
