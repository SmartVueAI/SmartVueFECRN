import {
	InputHTMLAttributes,
	JSX,
	SelectHTMLAttributes,
	TextareaHTMLAttributes,
	forwardRef,
} from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
	label?: string;
	error?: string;
	fullWidth?: boolean;
	textareaStyle?: string;
	rows?: number;
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string | (() => JSX.Element);
	error?: string;
	fullWidth?: boolean;
	inputStyle?: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
	label?: string;
	error?: string;
	fullWidth?: boolean;
	selectStyle?: string;
	options: { value: string; label: string }[];
	placeholder?: string;
}

// Input component with forwardRef
const Input = forwardRef<HTMLInputElement, InputProps>(
	(
		{
			label,
			error,
			fullWidth = false,
			className = "",
			inputStyle = "",
			id,
			required,
			...rest
		},
		ref
	) => {
		const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
		const widthClass = fullWidth ? "w-full" : "";

		return (
			<div className={`${widthClass} ${className}`}>
				{label && (
					<label
						htmlFor={inputId}
						className="block text-sm font-medium text-black dark:text-white mb-1"
					>
						{typeof label === "string" ? label : label()}
						{required && <span className="text-red-500 ml-1">*</span>}
					</label>
				)}
				<input
					ref={ref}
					id={inputId}
					required={required}
					className={`px-4 py-3 border-2 rounded-md w-full bg-transparent dark:bg-gray-700 text-black dark:text-white 
                  focus:outline-none focus:ring-2 focus:ring-primary-light ${inputStyle}
                  ${
										error ? "border-red-500" : "border-black dark:border-white"
									}`}
					{...rest}
				/>
				{error && <p className="mt-1 text-sm text-red-500">{error}</p>}
			</div>
		);
	}
);

Input.displayName = "Input";

// TextArea component with forwardRef
const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
	(
		{
			label,
			error,
			fullWidth = false,
			className = "",
			textareaStyle = "",
			id,
			rows = 4,
			required,
			...rest
		},
		ref
	) => {
		const textareaId =
			id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
		const widthClass = fullWidth ? "w-full" : "";

		return (
			<div className={`${widthClass} ${className}`}>
				{label && (
					<label
						htmlFor={textareaId}
						className="block text-sm font-medium text-black dark:text-white mb-1"
					>
						{label}
						{required && <span className="text-red-500 ml-1">*</span>}
					</label>
				)}
				<textarea
					ref={ref}
					id={textareaId}
					rows={rows}
					required={required}
					className={`px-4 py-3 border-2 rounded-md w-full bg-transparent dark:bg-gray-700 text-black dark:text-white 
                focus:outline-none focus:ring-2 focus:ring-primary-light ${textareaStyle}
                ${error ? "border-red-500" : "border-black dark:border-white"}`}
					{...rest}
				/>
				{error && <p className="mt-1 text-sm text-red-500">{error}</p>}
			</div>
		);
	}
);

TextArea.displayName = "TextArea";

// Select component with forwardRef
const Select = forwardRef<HTMLSelectElement, SelectProps>(
	(
		{
			label,
			error,
			fullWidth = false,
			className = "",
			selectStyle = "",
			id,
			options,
			placeholder,
			required,
			...rest
		},
		ref
	) => {
		const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
		const widthClass = fullWidth ? "w-full" : "";

		return (
			<div className={`${widthClass} ${className}`}>
				{label && (
					<label
						htmlFor={selectId}
						className="block text-sm font-medium text-black dark:text-white mb-1"
					>
						{label}
						{required && <span className="text-red-500 ml-1">*</span>}
					</label>
				)}
				<div className="relative">
					<select
						ref={ref}
						id={selectId}
						required={required}
						className={`px-4 py-3 border-2 rounded-md w-full bg-transparent dark:bg-gray-700 text-black dark:text-white 
						focus:outline-none focus:ring-2 focus:ring-primary-light appearance-none ${selectStyle}
						${error ? "border-red-500" : "border-black dark:border-white"}`}
						{...rest}
					>
						{placeholder && (
							<option value="" disabled>
								{placeholder}
							</option>
						)}
						{options.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
					<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-black dark:text-white">
						<svg
							className="fill-current h-4 w-4"
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 20 20"
						>
							<path
								fillRule="evenodd"
								d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
								clipRule="evenodd"
							/>
						</svg>
					</div>
				</div>
				{error && <p className="mt-1 text-sm text-red-500">{error}</p>}
			</div>
		);
	}
);

Select.displayName = "Select";

export { Input, Select, TextArea };
