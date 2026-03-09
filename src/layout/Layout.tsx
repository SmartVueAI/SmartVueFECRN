import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

const Layout: React.FC = () => {
	return (
		<div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-200">
			<Header />

			<main className="flex-grow">
				<Outlet />
			</main>

			<Footer />
		</div>
	);
};

export default Layout;
