// src/utils/validators.ts
/**
 * Email validation
 */
export const isValidEmail = (email: string): boolean => {
	const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return regex.test(email);
};

/**
 * Password validation (min 8 chars, at least 1 letter, 1 number, 1 special char)
 */
export const isValidPassword = (password: string): boolean => {
	const regex =
		/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
	return regex.test(password);
};

/**
 * Credit card validation
 */
export const isValidCreditCard = (cardNumber: string): boolean => {
	// Remove spaces and dashes
	const cleaned = cardNumber.replace(/[\s-]/g, "");

	// Check if it contains only digits and has a valid length
	if (!/^\d{13,19}$/.test(cleaned)) return false;

	// Luhn algorithm
	const digits = cleaned.split("").map(Number);
	for (let i = digits.length - 2; i >= 0; i -= 2) {
		digits[i] *= 2;
		if (digits[i] > 9) digits[i] -= 9;
	}

	const sum = digits.reduce((acc, digit) => acc + digit, 0);
	return sum % 10 === 0;
};

/**
 * Phone number validation
 */
export const isValidPhoneNumber = (phoneNumber: string): boolean => {
	const regex = /^\+?[1-9]\d{9,14}$/;
	return regex.test(phoneNumber.replace(/[\s-()]/g, ""));
};

/**
 * Postal code validation (US)
 */
export const isValidUSZipCode = (zipCode: string): boolean => {
	const regex = /^\d{5}(-\d{4})?$/;
	return regex.test(zipCode);
};

/**
 * URL validation
 */
export const isValidURL = (url: string): boolean => {
	try {
		new URL(url);
		return true;
	} catch {
		return false;
	}
};

/**
 * Form field validation
 */
export const validateField = (
	value: string,
	fieldType:
		| "email"
		| "password"
		| "creditCard"
		| "phone"
		| "zipUS"
		| "required"
		| "url"
): { valid: boolean; message?: string } => {
	switch (fieldType) {
		case "email":
			return {
				valid: isValidEmail(value),
				message: isValidEmail(value)
					? undefined
					: "Please enter a valid email address",
			};
		case "password":
			return {
				valid: isValidPassword(value),
				message: isValidPassword(value)
					? undefined
					: "Password must be at least 8 characters and include a letter, number, and special character",
			};
		case "creditCard":
			return {
				valid: isValidCreditCard(value),
				message: isValidCreditCard(value)
					? undefined
					: "Please enter a valid credit card number",
			};
		case "phone":
			return {
				valid: isValidPhoneNumber(value),
				message: isValidPhoneNumber(value)
					? undefined
					: "Please enter a valid phone number",
			};
		case "zipUS":
			return {
				valid: isValidUSZipCode(value),
				message: isValidUSZipCode(value)
					? undefined
					: "Please enter a valid US ZIP code",
			};
		case "required":
			return {
				valid: value.trim() !== "",
				message: value.trim() !== "" ? undefined : "This field is required",
			};
		case "url":
			return {
				valid: isValidURL(value),
				message: isValidURL(value) ? undefined : "Please enter a valid URL",
			};
		default:
			return { valid: true };
	}
};

// Helper function to validate numeric fields
export const validateNumericField = (
	value: number | undefined,
	fieldName: string,
	min: number = 0,
	max?: number
): string | null => {
	if (value === undefined || value === null || value === 0) {
		return `${fieldName} is required`;
	}
	if (value < min) {
		return `${fieldName} must be at least ${min}`;
	}
	if (max !== undefined && value >= max) {
		return `${fieldName} must be less than ${max}`;
	}
	return null;
};
