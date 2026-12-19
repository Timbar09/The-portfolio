import { useTheme } from "../../context/theme";

import { MdOutlineLightMode as LightModeIcon } from "react-icons/md";
import { MdOutlineDarkMode as DarkModeIcon } from "react-icons/md";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="nav__themeToggle" onClick={toggleTheme}>
      <span className="light">Dark</span>

      <span className="dark">Light</span>

      <span
        className={`nav__themeToggle--slider flex flex-ai-c gap-1 ${theme}mode`}
      >
        {theme === "light" ? <LightModeIcon /> : <DarkModeIcon />}
        <span>{theme === "light" ? "Light" : "Dark"}</span>
      </span>
    </button>
  );
};

export default ThemeToggle;
