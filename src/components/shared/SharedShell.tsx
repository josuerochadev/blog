import { useTheme } from "../../hooks/use-theme";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ThemeToggle from "./ThemeToggle";
import FloatingLanguageSwitcher from "./FloatingLanguageSwitcher";
import BackgroundGradient from "./BackgroundGradient";
import BottomBlur from "./BottomBlur";
import ScrollToTop from "./ScrollToTop";

export default function SharedShell({ children }: { children?: React.ReactNode }) {
	const { theme, toggleTheme } = useTheme();

	return (
		<>
			<BackgroundGradient />
			<Navbar />
			<FloatingLanguageSwitcher />
			<ThemeToggle theme={theme} toggleTheme={toggleTheme} />
			{children}
			<ScrollToTop />
			<BottomBlur />
			<Footer />
		</>
	);
}
