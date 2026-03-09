import React from "react";
import { Link } from "react-router-dom";

import { User } from "lucide-react";
import Button from "../components/common/Button";
import { SmallText } from "../components/common/Typography";

const Footer: React.FC = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="w-full border-t-2 py-10 border-[#D4D4D4] px-4 sm:px-6 mt-auto">
			<div className="mb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row justify-between items-center gap-4">
				<Link
					to="/"
					onClick={() => {
						window.scrollTo({ top: 0, behavior: "smooth" });
					}}
					className="flex items-center"
				>
					<User className="text-black dark:text-white transition-colors h-8" />
				</Link>

				<nav className="flex text-center items-center gap-2 md:gap-8  flex-col md:flex-row justify-center">
					<Button as={Link} to="/about" variant="text">
						About Us
					</Button>
				</nav>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
				<SmallText>© {currentYear} New</SmallText>

				<div className="flex items-center space-x-4 sm:space-x-6">
					<Link
						to="/privacy-policy"
						className="text-xs text-black dark:text-white transition-colors"
					>
						Privacy Policy
					</Link>
					<span className="text-gray-300 dark:text-primary">•</span>
					<Link
						to="/terms-of-use"
						className="text-xs text-black dark:text-white transition-colors"
					>
						Terms of use
					</Link>
					<span className="text-gray-300 dark:text-primary">•</span>
					<Link
						to="/cookie-policy"
						className="text-xs text-black dark:text-white transition-colors"
					>
						Cookie Policy
					</Link>
				</div>

				<div className="flex items-center space-x-4">
					<a
						aria-label="Instagram"
						href="#"
						rel="noreferrer noopener"
						target="_blank"
						className="text-black dark:text-white transition-colors"
					>
						<svg
							width="30"
							height="30"
							viewBox="0 0 30 30"
							className="fill-current"
						>
							<path d="M11.22 6H18.78C21.66 6 24 8.34 24 11.22V18.78C24 20.1644 23.45 21.4922 22.4711 22.4711C21.4922 23.45 20.1644 24 18.78 24H11.22C8.34 24 6 21.66 6 18.78V11.22C6 9.83557 6.54996 8.50784 7.5289 7.5289C8.50784 6.54996 9.83557 6 11.22 6ZM11.04 7.8C10.1807 7.8 9.35659 8.14136 8.74897 8.74897C8.14136 9.35659 7.8 10.1807 7.8 11.04V18.96C7.8 20.751 9.249 22.2 11.04 22.2H18.96C19.8193 22.2 20.6434 21.8586 21.251 21.251C21.8586 20.6434 22.2 19.8193 22.2 18.96V11.04C22.2 9.249 20.751 7.8 18.96 7.8H11.04ZM19.725 9.15C20.0234 9.15 20.3095 9.26853 20.5205 9.4795C20.7315 9.69048 20.85 9.97663 20.85 10.275C20.85 10.5734 20.7315 10.8595 20.5205 11.0705C20.3095 11.2815 20.0234 11.4 19.725 11.4C19.4266 11.4 19.1405 11.2815 18.9295 11.0705C18.7185 10.8595 18.6 10.5734 18.6 10.275C18.6 9.97663 18.7185 9.69048 18.9295 9.4795C19.1405 9.26853 19.4266 9.15 19.725 9.15ZM15 10.5C16.1935 10.5 17.3381 10.9741 18.182 11.818C19.0259 12.6619 19.5 13.8065 19.5 15C19.5 16.1935 19.0259 17.3381 18.182 18.182C17.3381 19.0259 16.1935 19.5 15 19.5C13.8065 19.5 12.6619 19.0259 11.818 18.182C10.9741 17.3381 10.5 16.1935 10.5 15C10.5 13.8065 10.9741 12.6619 11.818 11.818C12.6619 10.9741 13.8065 10.5 15 10.5ZM15 12.3C14.2839 12.3 13.5972 12.5845 13.0908 13.0908C12.5845 13.5972 12.3 14.2839 12.3 15C12.3 15.7161 12.5845 16.4028 13.0908 16.9092C13.5972 17.4155 14.2839 17.7 15 17.7C15.7161 17.7 16.4028 17.4155 16.9092 16.9092C17.4155 16.4028 17.7 15.7161 17.7 15C17.7 14.2839 17.4155 13.5972 16.9092 13.0908C16.4028 12.5845 15.7161 12.3 15 12.3Z" />
						</svg>

						<span className="sr-only">Instagram</span>
					</a>

					<a
						aria-label="Twitter"
						href="#"
						rel="noreferrer noopener"
						target="_blank"
						className="text-black dark:text-white transition-colors"
					>
						<svg
							className="fill-current"
							width="30"
							height="30"
							viewBox="0 0 30 30"
						>
							<path d="M24 9.42815C23.3375 9.72815 22.6233 9.9253 21.8834 10.0196C22.6405 9.5653 23.2256 8.8453 23.501 7.97958C22.7868 8.40815 21.9952 8.70815 21.1606 8.87958C20.4809 8.14244 19.5258 7.71387 18.4417 7.71387C16.4197 7.71387 14.7677 9.35958 14.7677 11.391C14.7677 11.6824 14.8021 11.9653 14.8623 12.231C11.7992 12.0767 9.0717 10.611 7.25621 8.39101C6.93786 8.93101 6.75717 9.5653 6.75717 10.2339C6.75717 11.511 7.40249 12.6424 8.40057 13.2853C7.78967 13.2853 7.2218 13.1139 6.72275 12.8567V12.8824C6.72275 14.6653 7.99618 16.1567 9.6826 16.491C9.14116 16.6386 8.57274 16.6592 8.02199 16.551C8.25568 17.2817 8.71337 17.9211 9.3307 18.3792C9.94804 18.8374 10.694 19.0913 11.4637 19.1053C10.159 20.1342 8.54168 20.6904 6.87763 20.6824C6.58509 20.6824 6.29254 20.6653 6 20.631C7.6348 21.6767 9.57935 22.2853 11.6616 22.2853C18.4417 22.2853 22.1673 16.6796 22.1673 11.8196C22.1673 11.6567 22.1673 11.5024 22.1587 11.3396C22.8815 10.8253 23.501 10.1739 24 9.42815Z" />
						</svg>

						<span className="sr-only">Twitter</span>
					</a>

					<a
						aria-label="TikTok"
						href="#"
						rel="noreferrer noopener"
						target="_blank"
						className="text-black dark:text-white transition-colors"
					>
						<svg
							width="30"
							height="30"
							viewBox="0 0 30 30"
							className="fill-current"
						>
							<g clipPath="url(#clip0_168_52)">
								<path d="M15.3938 6.015C16.3763 6 17.3513 6.0075 18.3263 6C18.3863 7.1475 18.7988 8.3175 19.6388 9.1275C20.4788 9.96 21.6638 10.3425 22.8188 10.47V13.4925C21.7388 13.455 20.6513 13.23 19.6688 12.765C19.2413 12.57 18.8438 12.3225 18.4538 12.0675C18.4463 14.2575 18.4613 16.4475 18.4388 18.63C18.3788 19.68 18.0338 20.7225 17.4263 21.585C16.4438 23.025 14.7413 23.9625 12.9938 23.9925C11.9213 24.0525 10.8488 23.76 9.93384 23.22C8.41884 22.3275 7.35384 20.6925 7.19634 18.9375C7.18134 18.5625 7.17384 18.1875 7.18884 17.82C7.32384 16.395 8.02884 15.03 9.12384 14.1C10.3688 13.02 12.1088 12.5025 13.7363 12.81C13.7513 13.92 13.7063 15.03 13.7063 16.14C12.9638 15.9 12.0938 15.9675 11.4413 16.4175C10.9688 16.725 10.6088 17.1975 10.4213 17.73C10.2638 18.1125 10.3088 18.5325 10.3163 18.9375C10.4963 20.1675 11.6813 21.2025 12.9413 21.09C13.7813 21.0825 14.5838 20.595 15.0188 19.8825C15.1613 19.635 15.3188 19.38 15.3263 19.0875C15.4013 17.745 15.3713 16.41 15.3788 15.0675C15.3863 12.045 15.3713 9.03 15.3938 6.015Z" />
							</g>
							<defs>
								<clipPath id="clip0_168_52">
									<rect
										width="18"
										height="18"
										fill="white"
										transform="translate(6 6)"
									/>
								</clipPath>
							</defs>
						</svg>

						<span className="sr-only">TikTok</span>
					</a>

					<a
						aria-label="Facebook"
						href="#"
						rel="noreferrer noopener"
						target="_blank"
						className="text-black dark:text-white transition-colors"
					>
						<svg
							width="30"
							height="30"
							viewBox="0 0 30 30"
							className="fill-current"
						>
							<path d="M24 15.0226C24 10.0421 19.968 6 15 6C10.032 6 6 10.0421 6 15.0226C6 19.3895 9.096 23.0256 13.2 23.8647V17.7293H11.4V15.0226H13.2V12.7669C13.2 11.0256 14.613 9.60902 16.35 9.60902H18.6V12.3158H16.8C16.305 12.3158 15.9 12.7218 15.9 13.218V15.0226H18.6V17.7293H15.9V24C20.445 23.5489 24 19.7053 24 15.0226Z" />
						</svg>

						<span className="sr-only">Facebook</span>
					</a>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
