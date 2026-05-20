import { useTranslation } from "react-i18next";
import LetterRippleEffect from "./LetterRippleEffect";
import "../../i18n";

const PORTFOLIO_URL = "https://josuerocha.dev";

const FOOTER_NAV: { key: string; href: string }[] = [
	{ key: "home", href: `${PORTFOLIO_URL}/#hero` },
	{ key: "about", href: `${PORTFOLIO_URL}/#bio` },
	{ key: "work", href: `${PORTFOLIO_URL}/#projects` },
	{ key: "blog", href: "/" },
	{ key: "contact", href: `${PORTFOLIO_URL}/#contact` },
];

export default function Footer() {
	const { t } = useTranslation('common');

	return (
		<footer className="relative w-full bg-transparent text-[#1A1A1A] dark:text-[#E8E8E8] pt-8 pb-40 px-6 md:px-10 text-center border-t border-[#DDD6CA] dark:border-[#2A2A2A]">
			<h2 className="text-2xl font-display font-extrabold mb-6 flex flex-wrap justify-center gap-x-2" style={{ fontVariationSettings: 'var(--fv-editorial)' }}>
				<LetterRippleEffect text="Josué " />
				<LetterRippleEffect text="Rocha" />
			</h2>
			<nav aria-label="Footer navigation" className="flex justify-center gap-5 sm:gap-8 mb-6 text-base font-bold uppercase tracking-wider">
				{FOOTER_NAV.map(({ key, href }) => (
					<a
						key={key}
						href={href}
						className="transition-colors duration-200 hover:text-[#6900FF] dark:hover:text-[#9B78E8]"
					>
						{t(`navigation.${key}`)}
					</a>
				))}
			</nav>
			<p className="font-display italic font-normal text-sm text-[#888888] mb-6">{t('footer.craftedWith')}</p>
			<div className="w-16 h-px bg-[#DDD6CA] dark:bg-[#2A2A2A] mx-auto mb-6" />
			<div className="flex justify-center gap-4 mb-2 text-xs text-[#888888]">
				<a
					href={`${PORTFOLIO_URL}/mentions-legales`}
					className="hover:text-[#6900FF] dark:hover:text-[#9B78E8] transition-colors underline"
				>
					{t('footer.legalNotice')}
				</a>
				<span>•</span>
				<a
					href={`${PORTFOLIO_URL}/politique-confidentialite`}
					className="hover:text-[#6900FF] dark:hover:text-[#9B78E8] transition-colors underline"
				>
					{t('footer.privacy')}
				</a>
			</div>
			<p className="text-xs text-[#B0B0B0]">
				© {new Date().getFullYear()} Josué Rocha. {t('footer.allRights')}
			</p>
		</footer>
	);
}
