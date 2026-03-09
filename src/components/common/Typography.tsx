import React from "react";
import { cn } from "../../utils/cn";

// Heading Components
export const H1: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
	children,
	className = "",
	...props
}) => (
	<h1
		className={cn(
			"text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white leading-tight",
			className
		)}
		{...props}
	>
		{children}
	</h1>
);

export const H2: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
	children,
	className = "",
	...props
}) => (
	<h2
		className={cn(
			"text-2xl sm:text-3xl md:text-4xl font-bold text-black dark:text-white leading-tight",
			className
		)}
		{...props}
	>
		{children}
	</h2>
);

export const H3: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
	children,
	className = "",
	...props
}) => (
	<h3
		className={cn(
			"text-xl sm:text-2xl md:text-3xl font-bold text-black dark:text-white leading-tight",
			className
		)}
		{...props}
	>
		{children}
	</h3>
);

export const H4: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
	children,
	className = "",
	...props
}) => (
	<h4
		className={cn(
			"text-lg sm:text-xl md:text-2xl font-semibold text-black dark:text-white leading-tight",
			className
		)}
		{...props}
	>
		{children}
	</h4>
);

export const Heading: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
	children,
	className = "",
	...props
}) => (
	<h2
		className={cn(
			"text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black dark:text-white leading-tight",
			className
		)}
		{...props}
	>
		{children}
	</h2>
);

// Paragraph Components
export const P: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
	children,
	className = "",
	...props
}) => (
	<p
		className={cn(
			"text-sm sm:text-base text-black dark:text-white leading-relaxed",
			className
		)}
		{...props}
	>
		{children}
	</p>
);

export const BodyText: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
	children,
	className = "",
	...props
}) => (
	<p
		className={cn(
			"text-sm sm:text-base md:text-lg text-black dark:text-white leading-relaxed",
			className
		)}
		{...props}
	>
		{children}
	</p>
);

export const SmallText: React.FC<
	React.HTMLAttributes<HTMLParagraphElement>
> = ({ children, className = "", ...props }) => (
	<p
		className={cn(
			"text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400 leading-normal",
			className
		)}
		{...props}
	>
		{children}
	</p>
);

export const Caption: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
	children,
	className = "",
	...props
}) => (
	<p
		className={cn(
			"text-xs md:text-sm text-gray-500 dark:text-gray-500 leading-normal italic",
			className
		)}
		{...props}
	>
		{children}
	</p>
);

// Link Component
export const Link: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement>> = ({
	children,
	className = "",
	...props
}) => (
	<a
		className={cn(
			"text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition-colors duration-300",
			className
		)}
		{...props}
	>
		{children}
	</a>
);

// Typography Composition Component
export const Typography: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
	children,
	className = "",
	...props
}) => (
	<div
		className={cn(
			"w-full max-w-prose px-4 sm:px-6 md:px-0 mx-auto space-y-4 sm:space-y-6 md:space-y-8",
			className
		)}
		{...props}
	>
		{children}
	</div>
);

// Gradient Text Component
export const GradientText: React.FC<{
	children: React.ReactNode;
	className?: string;
	from?: string;
	to?: string;
}> = ({
	children,
	className = "",
	from = "from-blue-600",
	to = "to-purple-600",
}) => {
	return (
		<span
			className={cn(
				`bg-gradient-to-r ${from} ${to} bg-clip-text text-transparent`,
				className
			)}
		>
			{children}
		</span>
	);
};

// Section Title Component
export const SectionTitle: React.FC<
	React.HTMLAttributes<HTMLHeadingElement>
> = ({ children, className = "", ...props }) => (
	<h2
		className={cn(
			"text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8 text-black dark:text-white text-center",
			className
		)}
		{...props}
	>
		{children}
	</h2>
);

// Lead Paragraph Component
export const LeadText: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
	children,
	className = "",
	...props
}) => (
	<p
		className={cn(
			"text-lg sm:text-xl md:text-2xl text-black dark:text-white leading-relaxed mb-6 font-light",
			className
		)}
		{...props}
	>
		{children}
	</p>
);

// Blockquote Component
export const Blockquote: React.FC<
	React.BlockquoteHTMLAttributes<HTMLQuoteElement>
> = ({ children, className = "", ...props }) => (
	<blockquote
		className={cn(
			"pl-4 border-l-4 border-white dark:border-black italic text-black dark:text-white my-6",
			className
		)}
		{...props}
	>
		{children}
	</blockquote>
);

const TypographyComponents = {
	H1,
	H2,
	H3,
	H4,
	Heading,
	P,
	BodyText,
	SmallText,
	Caption,
	Link,
	Typography,
	GradientText,
	SectionTitle,
	LeadText,
	Blockquote,
};

export default TypographyComponents;
