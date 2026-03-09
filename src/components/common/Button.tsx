import { ArrowRight, Loader2 } from "lucide-react";
import { ButtonHTMLAttributes, ElementType, forwardRef, useState } from "react";
import { Link } from "react-router-dom";

type ButtonVariant = "primary" | "secondary" | "text" | "arrow" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	fullWidth?: boolean;
	as?: ElementType;
	to?: string; // For react-router-dom Link
	href?: string; // For regular anchor links
	className?: string;
	icon?: React.ReactNode;
	loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
	(
		{
			children,
			variant = "primary",
			size = "md",
			fullWidth = false,
			className = "",
			type = "button",
			as,
			to,
			href,
			icon,
			loading = false,
			disabled,
			...rest
		},
		ref
	) => {
		const [isHovered, setIsHovered] = useState(false);
		const isDisabled = disabled || loading;

		// Determine the component to render based on props
		let Component: ElementType = as || "button";
		if (to) Component = Link;
		else if (href) Component = "a";

		const baseStyles =
			"font-semibold transition-all duration-300 relative cursor-pointer";

		// Modified variant styles to respect disabled state
		const getVariantStyles = () => {
			if (isDisabled) {
				switch (variant) {
					case "primary":
						return "bg-gray-300 text-gray-600 !cursor-not-allowed rounded-[8px]";
					case "outline":
						return "bg-transparent border-2 border-gray-400 text-gray-400 !cursor-not-allowed rounded-[8px]";
					case "arrow":
						return "bg-gray-300 text-gray-600 !cursor-not-allowed rounded-[8px] inline-flex items-center";
					default:
						return "text-gray-400 !cursor-not-allowed";
				}
			}

			switch (variant) {
				case "primary":
					return "bg-primary hover:opacity-90 text-white rounded-[8px]";
				case "secondary":
					return "!font-medium bg-transparent hover:text-blue-700";
				case "text":
					return "bg-transparent !p-0 text-black dark:text-white hover:text-primary";
				case "arrow":
					return "bg-primary hover:opacity-90 text-white rounded-[8px] inline-flex items-center";
				case "outline":
					return "bg-transparent border-2 border-primary text-primary rounded-[8px] hover:bg-blue-50";
				default:
					return "";
			}
		};

		const sizeStyles = {
			sm: "text-xs px-4 py-1.5",
			md: "text-sm px-6 py-2",
			lg: "text-base px-8 py-3",
		};

		// Special styles for text variant (underline animation)
		const textStyles =
			variant === "text" && !isDisabled
				? `
      after:content-[''] after:absolute after:bg-current after:h-0.5 after:w-0 after:left-0 after:bottom-0
      after:transition-all after:duration-300 hover:after:w-full
    `
				: "";

		// Special styles for arrow variant
		const arrowStyles = variant === "arrow" ? "pr-12" : "";

		// Width class
		const widthClass = fullWidth ? "w-full" : "";

		// Focus styles - only apply when not disabled
		const focusStyles = !isDisabled
			? "focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-blue-200"
			: "";

		const combinedClassName = `
		${baseStyles} 
		${getVariantStyles()} 
		${sizeStyles[size]} 
		${textStyles}
		${arrowStyles}
		${widthClass} 
		${focusStyles}
      ${
				loading && (variant === "primary" || variant === "outline")
					? "flex items-center justify-center gap-2"
					: ""
			}
      ${className}
    `.trim();

		const handleMouseEnter = () => !isDisabled && setIsHovered(true);
		const handleMouseLeave = () => !isDisabled && setIsHovered(false);

		// Props for the component
		const componentProps = {
			className: combinedClassName,
			type,
			ref,
			...rest,
			...(to ? { to } : {}),
			...(href ? { href } : {}),
			onMouseEnter: handleMouseEnter,
			onMouseLeave: handleMouseLeave,
			disabled: isDisabled,
		};

		// Determine spinner color based on variant
		const spinnerColor =
			variant === "outline" && !isHovered ? "text-primary" : "";

		return (
			<Component {...componentProps}>
				{loading && (variant === "primary" || variant === "outline") && (
					<Loader2 size={20} className={`animate-spin ${spinnerColor}`} />
				)}
				{children}

				{variant === "arrow" && (
					<span
						className={`absolute right-6 transition-transform duration-300 ${
							isHovered ? "translate-x-1" : ""
						}`}
						aria-hidden="true"
					>
						{loading ? (
							<Loader2 size={20} className="animate-spin" />
						) : icon ? (
							icon
						) : (
							<ArrowRight size={20} />
						)}
					</span>
				)}
			</Component>
		);
	}
);

Button.displayName = "Button";

export default Button;
