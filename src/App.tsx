import React from "react";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";

// Import pages
import Layout from "./layout/Layout";
import AboutPage from "./pages/AboutPage";
import SigninPage from "./pages/auth/SigninPage";
import SignupPage from "./pages/auth/SignupPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

const App: React.FC = () => {
	return (
		<>
			<Toaster
				containerStyle={{
					zIndex: 999999999999999,
				}}
			/>

			<ScrollToTop />

			<Routes>
				{/* Routes wrapped with Layout */}
				<Route element={<Layout />}>
					<Route path="/" element={<HomePage />} />
					<Route path="/about" element={<AboutPage />} />
					<Route path="/signin" element={<SigninPage />} />
					<Route path="/signup" element={<SignupPage />} />
					<Route path="/contact" element={<ContactPage />} />
				</Route>

				{/* Catch-all Route */}
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</>
	);
};

export default App;
