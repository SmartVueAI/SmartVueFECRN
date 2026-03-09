import React, { JSX } from "react";

// Utility function to truncate text
const truncateText = (text: string, maxLength: number): string => {
	if (text.length <= maxLength) return text;
	return text.substring(0, maxLength) + "...";
};

// Define types for the column configuration
export interface ColumnConfig<T> {
	field: keyof T | string;
	header: React.ReactNode;
	headerClassName?: string;
	cellClassName?: string;
	headerStyle?: React.CSSProperties;
	cellStyle?: React.CSSProperties;
	render?: (row: T) => React.ReactNode;
	truncate?: number; // Maximum characters before truncation
}

// Define props for the Table component
interface TableProps<T> {
	data: T[];
	columns: ColumnConfig<T>[];
	keyField?: keyof T;
	tableClassName?: string;
	headerClassName?: string;
	bodyClassName?: string;
	stickyHeader?: boolean;
	maxHeight?: string | number;
	onRowClick?: (data: T) => void;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Table = <T extends Record<string, any>>({
	data = [] as T[],
	columns = [] as ColumnConfig<T>[],
	keyField = "id" as keyof T,
	tableClassName = "min-w-full divide-y divide-gray-200",
	headerClassName = "bg-gray-50",
	bodyClassName = "bg-white divide-y divide-gray-200",
	stickyHeader = true,
	maxHeight,
	onRowClick,
}: TableProps<T>): JSX.Element => {
	// Fallback if no data or columns provided
	if (!data.length || !columns.length) {
		return <div className="text-gray-500">No data to display</div>;
	}

	// Apply sticky header styles if stickyHeader is true
	const wrapperStyle: React.CSSProperties = stickyHeader
		? {
				position: "relative",
				maxHeight: maxHeight || "500px",
		  }
		: {};

	const stickyHeaderStyle: React.CSSProperties = stickyHeader
		? {
				position: "sticky",
				top: 0,
				zIndex: 10,
		  }
		: {};

	// Merge sticky header styles with existing header styles
	const enhancedHeaderClassName = stickyHeader
		? `${headerClassName} sticky top-0 z-10`
		: headerClassName;

	return (
		<div style={wrapperStyle}>
			<table className={tableClassName}>
				<thead className={enhancedHeaderClassName}>
					<tr>
						{columns.map((column, index) => (
							<th
								key={index}
								scope="col"
								className={
									column.headerClassName ||
									"px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
								}
								style={{
									...column.headerStyle,
									...(stickyHeader ? stickyHeaderStyle : {}),
								}}
							>
								{column.header}
							</th>
						))}
					</tr>
				</thead>
				<tbody className={bodyClassName}>
					{data.map((row) => {
						const rowKey = String(row[keyField]);

						return (
							<tr
								key={rowKey}
								className={
									onRowClick
										? "group hover:bg-gray-50 transition-colors duration-150"
										: ""
								}
								style={{ cursor: onRowClick ? "pointer" : "default" }}
								onClick={() => onRowClick && onRowClick(row)}
							>
								{columns.map((column, index) => {
									const fieldName = column.field as keyof T;
									let cellContent: React.ReactNode;

									if (column.render) {
										cellContent = column.render(row);
									} else {
										const rawValue = row[fieldName];
										const stringValue = String(rawValue || "");

										// Apply truncation if specified
										if (column.truncate && typeof rawValue === "string") {
											cellContent = truncateText(stringValue, column.truncate);
										} else {
											cellContent = rawValue;
										}
									}

									return (
										<td
											key={index}
											className={
												column.cellClassName ||
												"px-6 py-4 text-xs whitespace-nowrap text-center"
											}
											style={column.cellStyle}
											title={
												column.truncate && typeof row[fieldName] === "string"
													? String(row[fieldName])
													: undefined
											}
										>
											{cellContent}
										</td>
									);
								})}
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
};

export default Table;
