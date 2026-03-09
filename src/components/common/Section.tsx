const Section = ({
	children,
	id,
	className = "",
}: {
	children: React.ReactNode;
	className?: string;
	id?: string;
}) => {
	return (
		<section id={id} className={` ${className}`}>
			<div className="max-w-7xl mx-auto pt-24 md:pt-30 pb-7 md:pb-12 px-4 sm:px-6 lg:px-8">
				{children}
			</div>
		</section>
	);
};

export default Section;
