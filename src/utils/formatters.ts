// src/utils/formatters.ts
/**
 * Format price to display with currency symbol
 */
export const formatPrice = (
	price: number,
	currency: string = "USD"
): string => {
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
	}).format(price);
};

/**
 * Format date to a readable string
 */
export const formatDate = (date: string | Date): string => {
	const dateObj = typeof date === "string" ? new Date(date) : date;
	return new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "long",
		day: "numeric",
	}).format(dateObj);
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number = 100): string => {
	if (text.length <= maxLength) return text;
	return `${text.slice(0, maxLength)}...`;
};

/**
 * Format file size
 */
export const formatFileSize = (bytes: number): string => {
	if (bytes === 0) return "0 Bytes";

	const k = 1024;
	const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));

	return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

/**
 * Format phone number to (XXX) XXX-XXXX
 */
export const formatPhoneNumber = (phoneNumber: string): string => {
	const cleaned = phoneNumber.replace(/\D/g, "");
	const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);

	if (match) {
		return "(" + match[1] + ") " + match[2] + "-" + match[3];
	}

	return phoneNumber;
};

export const formatCurrency = (amount: number): string => {
	return new Intl.NumberFormat("en-NG", {
		style: "currency",
		currency: "NGN",
		minimumFractionDigits: 0,
	}).format(amount);
};

export const formatTime = (date: Date): string => {
	return date.toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit",
		hour12: true,
	});
};
