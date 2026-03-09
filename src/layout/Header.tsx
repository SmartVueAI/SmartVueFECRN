import { Moon, Sun, User } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

const Header: React.FC = () => {
	const { isDarkMode, toggleTheme } = useTheme();

	return (
		<header className="fixed top-0 left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 z-50">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<Link to="/" className="flex-shrink-0">
						<User className="text-black dark:text-white transition-colors h-8" />
					</Link>

					{/* Theme Toggle */}
					<button
						onClick={toggleTheme}
						className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
						title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
					>
						{isDarkMode ? (
							<Sun size={20} className="text-yellow-500" />
						) : (
							<Moon size={20} className="text-gray-700" />
						)}
					</button>
				</div>
			</div>
		</header>
	);
};

export default Header;
