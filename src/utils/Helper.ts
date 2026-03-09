// Helper function to get currency symbol
export const getCurrencySymbol = (currencyCode: string): string => {
	switch (currencyCode) {
		case "NGN":
			return "₦";
		case "USD":
			return "$";
		case "EUR":
			return "€";
		case "GBP":
			return "£";
		default:
			return currencyCode;
	}
};

export const extractErrorMessage = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	} else if (
		typeof error === "object" &&
		error !== null &&
		"message" in error
	) {
		return String(error.message);
	}
	return "An unexpected error occurred. Please try again later.";
};
