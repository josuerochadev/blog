import type React from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { FaSun, FaMoon } from "react-icons/fa";
import "../../i18n";

interface ThemeToggleProps {
	theme: "light" | "dark";
	toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
	const { t } = useTranslation("common");
	const isDark = theme === "dark";

	return (
		<button
			type="button"
			onClick={toggleTheme}
			className="
				fixed bottom-6 left-6 z-[99999] transform-gpu
				flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 rounded-full
				bg-white/80 dark:bg-[#1A1A1A]/80
				backdrop-blur-md border border-[#DDD6CA] dark:border-[#2A2A2A]
				text-[#1A1A1A] dark:text-[#E8E8E8]
				hover:text-[#6900FF] dark:hover:text-[#9B78E8]
				hover:border-[#6900FF]/30 dark:hover:border-[#9B78E8]/30
				font-sans font-bold text-sm
				transition-all duration-200 shadow-sm
				active:scale-95
				focus:outline-none focus:ring-2 focus:ring-[#6900FF] focus:ring-offset-2
			"
			aria-label={isDark ? t("theme.switchToLight") : t("theme.switchToDark")}
		>
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={theme}
					initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
					animate={{ rotate: 0, opacity: 1, scale: 1 }}
					exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
					transition={{ duration: 0.2, ease: "easeOut" }}
					className="flex items-center justify-center"
					aria-hidden="true"
				>
					{isDark ? <FaSun className="w-4 h-4 sm:w-5 sm:h-5" /> : <FaMoon className="w-4 h-4 sm:w-5 sm:h-5" />}
				</motion.span>
			</AnimatePresence>
		</button>
	);
};

export default ThemeToggle;
