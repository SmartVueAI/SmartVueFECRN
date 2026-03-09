import { RefreshCw } from "lucide-react";
import React from "react";

interface RefreshButtonProps {
	isRefreshing: boolean;
	isLoading?: boolean;
	onClick: () => void;
	className?: string;
}

const RefreshButton: React.FC<RefreshButtonProps> = ({
	isRefreshing,
	isLoading = false,
	onClick,
	className = "",
}) => {
	return (
		<button
			title="Refresh"
			type="button"
			onClick={onClick}
			disabled={isLoading || isRefreshing}
			className={`flex cursor-pointer items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
		>
			<RefreshCw
				size={16}
				className={`${isRefreshing ? "animate-spin" : ""}`}
			/>
		</button>
	);
};

export default RefreshButton;
