/* eslint-disable @typescript-eslint/no-explicit-any */
import { ColumnConfig } from "./Table";

interface LoadingSkeletonProps<T = Record<string, any>> {
	columnCount?: number;
	rowCount?: number;
	columns?: ColumnConfig<T>[];
	tableClassName?: string;
	headerClassName?: string;
	bodyClassName?: string;
	minWidth?: string; // New prop for minimum width
}

const LoadingSkeleton = <T extends Record<string, any>>({
	columnCount = 5,
	rowCount = 5,
	columns = [],
	tableClassName = "min-w-full divide-y divide-gray-200",
	headerClassName = "bg-gray-50",
	bodyClassName = "bg-white divide-y divide-gray-200",
	minWidth = "800px", // Default minimum width
}: LoadingSkeletonProps<T>) => {
	// Use provided columns length or fallback to columnCount
	const actualColumnCount = columns.length > 0 ? columns.length : columnCount;

	return (
		<div className="animate-pulse rounded overflow-hidden">
			<div className="overflow-x-auto">
				<table className={tableClassName} style={{ minWidth }}>
					<thead className={headerClassName}>
						<tr>
							{columns.length > 0
								? // If columns are provided, use their configuration
								  columns.map((column, index) => (
										<th
											key={`skeleton-header-${index}`}
											className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
												column.headerClassName || ""
											}`}
											style={{
												...column.headerStyle,
												minWidth: "120px", // Minimum width for each column
											}}
										>
											<div className="h-4 bg-gray-300 rounded w-3/4"></div>
										</th>
								  ))
								: // Otherwise use the columnCount
								  [...Array(actualColumnCount)].map((_, index) => (
										<th
											key={`skeleton-header-${index}`}
											className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
											style={{ minWidth: "120px" }} // Minimum width for each column
										>
											<div className="h-4 bg-gray-300 rounded w-3/4"></div>
										</th>
								  ))}
						</tr>
					</thead>
					<tbody className={bodyClassName}>
						{[...Array(rowCount)].map((_, rowIndex) => (
							<tr key={`skeleton-row-${rowIndex}`}>
								{columns.length > 0
									? // If columns are provided, use their configuration
									  columns.map((column, colIndex) => (
											<td
												key={`skeleton-cell-${rowIndex}-${colIndex}`}
												className={`px-6 py-4 whitespace-nowrap ${
													column.cellClassName || ""
												}`}
												style={{
													...column.cellStyle,
													minWidth: "120px", // Minimum width for each cell
												}}
											>
												<div className="h-4 bg-gray-200 rounded"></div>
											</td>
									  ))
									: // Otherwise use the columnCount
									  [...Array(actualColumnCount)].map((_, colIndex) => (
											<td
												key={`skeleton-cell-${rowIndex}-${colIndex}`}
												className="px-6 py-4 whitespace-nowrap"
												style={{ minWidth: "120px" }} // Minimum width for each cell
											>
												<div className="h-4 bg-gray-200 rounded"></div>
											</td>
									  ))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default LoadingSkeleton;
