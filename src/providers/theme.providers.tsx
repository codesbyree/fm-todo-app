import { useEffect, type ComponentPropsWithoutRef } from "react";

import { useThemeStore } from "../stores/theme.store";

export default function ThemeProviders(props: ComponentPropsWithoutRef<"div">) {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    const root = document.getElementById("root");
    root?.classList.remove("light");
    root?.classList.remove("dark");
    root?.classList.add(theme);
  }, [theme]);

  return <>{props.children}</>;
}
