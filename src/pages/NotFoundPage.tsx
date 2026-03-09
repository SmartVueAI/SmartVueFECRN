import { ArrowLeft, Home } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const NotFoundPage: React.FC = () => {
	const navigate = useNavigate();

	const handleGoBack = () => {
		navigate(-1);
	};

	return (
		<div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center px-4">
			<div className="max-w-md w-full text-center">
				{/* 404 Number */}
				<div className="mb-8">
					<h1 className="text-9xl font-bold text-primary dark:text-primary-light mb-4">
						404
					</h1>
					<div className="w-24 h-1 bg-primary dark:bg-primary-light mx-auto rounded-full"></div>
				</div>

				{/* Error Message */}
				<div className="mb-8">
					<h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
						Page Not Found
					</h2>
					<p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
						Oops! The page you're looking for doesn't exist. It might have been
						moved, deleted, or you entered the wrong URL.
					</p>
				</div>

				{/* Action Buttons */}
				<div className="space-y-4">
					<Link
						to="/"
						className="w-full inline-flex items-center justify-center px-6 py-3 bg-primary dark:bg-primary-light text-white font-medium rounded-lg hover:bg-primary-dark dark:hover:bg-primary transition-colors duration-200"
					>
						<Home size={20} className="mr-2" />
						Go Back Home
					</Link>

					<button
						type="button"
						onClick={handleGoBack}
						className="w-full cursor-pointer inline-flex items-center justify-center px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
					>
						<ArrowLeft size={20} className="mr-2" />
						Go Back
					</button>
				</div>
			</div>
		</div>
	);
};

export default NotFoundPage;
