import { useShallow } from "zustand/shallow";
import { useThemeStore } from "../stores/theme.store";

import iconMoon from "../assets/images/icon-moon.svg";
import iconSun from "../assets/images/icon-sun.svg";

import Button from "./ui/button";

export default function ThemeToggler() {
  const { theme, setTheme } = useThemeStore(
    useShallow((s) => ({
      theme: s.theme,
      setTheme: s.setTheme,
    })),
  );

  const toggleTheme = () => {
    if (theme === "dark") setTheme("light");
    else setTheme("dark");
  };

  const buttonIcon = {
    light: iconMoon,
    dark: iconSun,
  };

  return (
    <Button onClick={toggleTheme}>
      <img src={buttonIcon[theme]} alt="" className="w-5 h-5" />
    </Button>
  );
}
