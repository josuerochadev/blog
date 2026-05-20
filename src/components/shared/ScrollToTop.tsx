import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import SmileIcon from "./SmileIcon";
import "../../i18n";

export default function ScrollToTop() {
	const { t } = useTranslation('common');
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setVisible(window.scrollY > 300);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<button
			type="button"
			onClick={scrollToTop}
			aria-label={t('buttons.backToTop')}
			className={`fixed bottom-6 right-6 z-[9999] transform-gpu flex items-center gap-2
        px-4 py-2 sm:px-6 sm:py-3 rounded-full font-bold
        bg-white/80 dark:bg-[#1A1A1A]/80
        backdrop-blur-md border border-[#DDD6CA] dark:border-[#2A2A2A]
        text-[#1A1A1A] dark:text-[#E8E8E8]
        hover:text-[#6900FF] dark:hover:text-[#9B78E8]
        hover:border-[#6900FF]/30 dark:hover:border-[#9B78E8]/30
        font-sans uppercase tracking-wider text-sm
        transition-all duration-200
        focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#6900FF]
        active:scale-95 shadow-sm
        ${visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
		>
			<SmileIcon className="w-6 h-6 sm:w-10 sm:h-10" />
			<span className="text-sm sm:text-lg font-bold">{t('buttons.backToTop').toUpperCase()}</span>
		</button>
	);
}
