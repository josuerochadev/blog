import { useTheme } from "../../hooks/use-theme";
import ThemeToggle from "./ThemeToggle";

export default function ThemeProvider() {
	const { theme, toggleTheme } = useTheme();

	return <ThemeToggle theme={theme} toggleTheme={toggleTheme} />;
}
