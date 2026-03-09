import React from "react";

interface PaginationProps {
	currentPage: number;
	totalItems: number;
	pageSize: number;
	defaultPageSize?: number;
	onPageChange: (page: number) => void;
	onPageSizeChange?: (pageSize: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
	currentPage,
	totalItems,
	defaultPageSize,
	pageSize,
	onPageChange,
	onPageSizeChange,
}) => {
	const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

	// Generate array of page numbers to display with mobile consideration
	const getPageNumbers = () => {
		const pages = [];
		// Reduce max pages on mobile
		const maxPagesToShow = window.innerWidth < 640 ? 3 : 5;

		if (totalPages <= maxPagesToShow) {
			// Show all pages if there are fewer than maxPagesToShow
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			// Always show first page
			pages.push(1);

			// Calculate start and end of middle pages
			let middleStart = Math.max(2, currentPage - 1);
			let middleEnd = Math.min(totalPages - 1, currentPage + 1);

			// More aggressive adjustment for mobile
			if (window.innerWidth < 640) {
				if (currentPage <= 2) {
					middleEnd = Math.min(2, totalPages - 1);
				} else if (currentPage >= totalPages - 1) {
					middleStart = Math.max(totalPages - 1, 2);
				} else {
					middleStart = currentPage;
					middleEnd = currentPage;
				}
			} else {
				// Adjust if we're at the beginning or end
				if (currentPage <= 2) {
					middleEnd = 3;
				} else if (currentPage >= totalPages - 1) {
					middleStart = totalPages - 2;
				}
			}

			// Add ellipsis after first page if needed
			if (middleStart > 2) {
				pages.push("ellipsis1");
			}

			// Add middle pages
			for (let i = middleStart; i <= middleEnd; i++) {
				if (i !== 1 && i !== totalPages) {
					pages.push(i);
				}
			}

			// Add ellipsis before last page if needed
			if (middleEnd < totalPages - 1) {
				pages.push("ellipsis2");
			}

			// Always show last page (if it's not already included)
			if (totalPages > 1) {
				pages.push(totalPages);
			}
		}

		return pages;
	};

	const pageSizes = [5, 10, 20, 50];

	// Add pageSize only if it's not already included
	if (!pageSizes.includes(pageSize)) {
		pageSizes.push(pageSize);
	}

	if (defaultPageSize && !pageSizes.includes(defaultPageSize)) {
		pageSizes.push(defaultPageSize);
	}

	// Sort ascending
	pageSizes.sort((a, b) => a - b);

	return (
		<div className="flex flex-col space-y-3 py-4 bg-white border-t border-gray-200 sm:space-y-0 sm:flex-row sm:justify-between sm:items-center">
			{/* Results info and page size selector */}
			<div className="flex flex-row items-center justify-between">
				<p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left">
					Showing{" "}
					<span className="font-medium">
						{totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1}
					</span>{" "}
					to{" "}
					<span className="font-medium">
						{Math.min(currentPage * pageSize, totalItems)}
					</span>{" "}
					of <span className="font-medium">{totalItems}</span> results
				</p>

				{onPageSizeChange && (
					<div className="flex justify-center sm:ml-4">
						<select
							title="Items per page"
							className="block cursor-pointer px-2 py-1 text-xs sm:text-sm border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-md bg-white"
							value={pageSize}
							onChange={(e) => onPageSizeChange(Number(e.target.value))}
						>
							{pageSizes.map((size) => (
								<option key={size} className="cursor-pointer" value={size}>
									{size} per page
								</option>
							))}
						</select>
					</div>
				)}
			</div>

			{/* Pagination controls */}
			<div className="flex items-center justify-center space-x-1">
				{/* Previous button */}
				<button
					type="button"
					onClick={() => onPageChange(Math.max(1, currentPage - 1))}
					disabled={currentPage === 1}
					className="relative cursor-pointer inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					aria-label="Previous page"
				>
					<svg
						className="h-4 w-4 sm:h-5 sm:w-5"
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							fillRule="evenodd"
							d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
							clipRule="evenodd"
						/>
					</svg>
				</button>

				{/* Page numbers */}
				<div className="flex items-center space-x-1">
					{getPageNumbers().map((page, index) => (
						<React.Fragment key={index}>
							{page === "ellipsis1" || page === "ellipsis2" ? (
								<span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm font-medium text-gray-700">
									...
								</span>
							) : (
								<button
									type="button"
									onClick={() => onPageChange(Number(page))}
									className={`cursor-pointer inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 border text-xs sm:text-sm font-medium rounded-md transition-colors ${
										currentPage === page
											? "z-10 bg-blue-600 border-blue-600 text-white hover:bg-blue-700"
											: "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
									}`}
									aria-label={`Page ${page}`}
									aria-current={currentPage === page ? "page" : undefined}
								>
									{page}
								</button>
							)}
						</React.Fragment>
					))}
				</div>

				{/* Next button */}
				<button
					type="button"
					onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
					disabled={currentPage === totalPages}
					className="relative cursor-pointer inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					aria-label="Next page"
				>
					<svg
						className="h-4 w-4 sm:h-5 sm:w-5"
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							fillRule="evenodd"
							d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
							clipRule="evenodd"
						/>
					</svg>
				</button>
			</div>

			{/* Mobile-only compact page info */}
			<div className="flex justify-center sm:hidden">
				<span className="text-xs text-gray-500">
					Page {currentPage} of {totalPages}
				</span>
			</div>
		</div>
	);
};

export default Pagination;
