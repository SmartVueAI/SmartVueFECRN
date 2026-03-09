import * as TabsPrimitive from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import * as React from "react";
import { cn } from "../../utils/cn";

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef<
	React.ComponentRef<typeof TabsPrimitive.List>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => {
	const [activeTabRect, setActiveTabRect] = React.useState<{
		left: number;
		width: number;
		height: number;
	} | null>(null);
	const [isInitialized, setIsInitialized] = React.useState(false);
	const listRef = React.useRef<HTMLDivElement>(null);

	// Update active tab position
	const updateActiveTabRect = React.useCallback(() => {
		if (listRef.current) {
			const activeTab = listRef.current.querySelector(
				'[data-state="active"]'
			) as HTMLElement;

			if (activeTab) {
				const listRect = listRef.current.getBoundingClientRect();
				const activeRect = activeTab.getBoundingClientRect();

				setActiveTabRect({
					left: activeRect.left - listRect.left,
					width: activeRect.width,
					height: activeRect.height,
				});

				if (!isInitialized) {
					setIsInitialized(true);
				}
			}
		}
	}, [isInitialized]);

	React.useEffect(() => {
		// Initial update with a small delay to ensure DOM is ready
		const timer = setTimeout(updateActiveTabRect, 0);

		// Observer for attribute changes (when tab becomes active)
		const observer = new MutationObserver(() => {
			updateActiveTabRect();
		});

		if (listRef.current) {
			observer.observe(listRef.current, {
				attributes: true,
				subtree: true,
				attributeFilter: ["data-state"],
			});
		}

		// Handle resize with ResizeObserver for better performance
		let resizeObserver: ResizeObserver | null = null;
		if (typeof ResizeObserver !== "undefined" && listRef.current) {
			resizeObserver = new ResizeObserver(updateActiveTabRect);
			resizeObserver.observe(listRef.current);
		} else {
			// Fallback to window resize
			window.addEventListener("resize", updateActiveTabRect);
		}

		return () => {
			clearTimeout(timer);
			observer.disconnect();
			if (resizeObserver) {
				resizeObserver.disconnect();
			} else {
				window.removeEventListener("resize", updateActiveTabRect);
			}
		};
	}, [updateActiveTabRect]);

	// Combine refs
	React.useImperativeHandle(ref, () => listRef.current!);

	return (
		<div className="relative">
			<TabsPrimitive.List
				ref={listRef}
				className={cn(
					"relative inline-flex items-center justify-center rounded-lg p-1",
					"bg-gray-100 text-gray-600 dark:text-gray-400 dark:bg-meta-4",
					className
				)}
				{...props}
			/>

			{/* Animated background indicator */}
			{activeTabRect && (
				<motion.div
					className="absolute bg-white dark:bg-boxdark shadow-sm rounded-md pointer-events-none"
					style={{
						top: 4,
						zIndex: 1,
					}}
					initial={false}
					animate={{
						left: activeTabRect.left,
						width: activeTabRect.width,
						height: activeTabRect.height,
						opacity: isInitialized ? 1 : 0,
					}}
					transition={{
						type: "spring",
						stiffness: 400,
						damping: 25,
						mass: 0.8,
						duration: 0.3,
					}}
				/>
			)}
		</div>
	);
});
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
	React.ComponentRef<typeof TabsPrimitive.Trigger>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
	<TabsPrimitive.Trigger
		ref={ref}
		className={cn(
			// Layout and positioning - ensuring proper centering
			"relative z-10 inline-flex items-center justify-center",
			"px-3 py-1.5 min-h-[2.25rem]", // Consistent height
			"text-sm font-medium whitespace-nowrap",
			"rounded-md cursor-pointer",

			// Remove default backgrounds and borders
			"border-0 bg-transparent",

			// Colors and states
			"text-gray-600 dark:text-gray-400",
			"data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400",

			// Hover states
			"hover:text-gray-900 dark:hover:text-gray-200 transition-colors duration-200",
			"data-[state=active]:hover:text-blue-700 dark:data-[state=active]:hover:text-blue-300",

			// Focus states
			"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
			"ring-offset-white dark:ring-offset-boxdark dark:focus-visible:ring-blue-400",

			// Disabled states
			"disabled:pointer-events-none disabled:opacity-50",

			className
		)}
		{...props}
	>
		{/* Center the text content */}
		<span className="flex items-center justify-center leading-none">
			{children}
		</span>
	</TabsPrimitive.Trigger>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
	React.ComponentRef<typeof TabsPrimitive.Content>,
	React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
	<TabsPrimitive.Content
		ref={ref}
		className={cn(
			"mt-2 outline-none",
			"focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
			"ring-offset-white dark:ring-offset-boxdark dark:focus-visible:ring-blue-400",
			className
		)}
		{...props}
	/>
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsContent, TabsList, TabsTrigger };
