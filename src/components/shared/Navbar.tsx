import type React from "react";
import { useRef } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { navLinkHover } from "../../utils/motion-variants";
import SmileIcon from "./SmileIcon";
import "../../i18n";

const PORTFOLIO_URL = "https://josuerocha.dev";

const NAV_LINKS: { key: string; href: string }[] = [
	{ key: "about", href: `${PORTFOLIO_URL}/#bio` },
	{ key: "work", href: `${PORTFOLIO_URL}/#projects` },
	{ key: "blog", href: "/" },
	{ key: "contact", href: `${PORTFOLIO_URL}/#contact` },
];

const Navbar: React.FC = () => {
	const navRef = useRef<HTMLDivElement>(null);
	const { t } = useTranslation('common');

	return (
		<nav
			ref={navRef}
			aria-label="Main navigation"
			className="relative w-full bg-transparent backdrop-blur-md transform-gpu text-[#1A1A1A] dark:text-[#E8E8E8] font-bold text-sm sm:text-lg uppercase tracking-wider font-sans overflow-hidden py-4 sm:py-6 z-50 border-b border-[#DDD6CA] dark:border-[#2A2A2A]"
		>
			{/* Navigation links */}
			<div className="relative z-20 flex justify-between items-center max-w-6xl mx-auto px-4">
				<ul className="flex gap-3 sm:gap-6 md:gap-8 items-center mx-auto">
					<li>
						<a
							href={`${PORTFOLIO_URL}/#hero`}
							className="transition-colors duration-200 text-[#1A1A1A] dark:text-[#E8E8E8] hover:text-[#6900FF] dark:hover:text-[#9B78E8] focus:outline-none focus:ring-2 focus:ring-[#6900FF] focus:ring-offset-2 rounded-lg"
							aria-label="Home"
						>
							<SmileIcon className="w-8 h-8 sm:w-10 sm:h-10" />
						</a>
					</li>

					{NAV_LINKS.map(({ key, href }) => (
						<li key={key}>
							<motion.a
								href={href}
								variants={navLinkHover}
								initial="initial"
								animate="initial"
								whileHover="hover"
								className="inline-block cursor-pointer hover:text-[#6900FF] dark:hover:text-[#9B78E8] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#6900FF] focus:ring-offset-2 rounded px-1 py-1 sm:px-2 text-xs sm:text-base"
							>
								{t(`navigation.${key}`)}
							</motion.a>
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
};

export default Navbar;
