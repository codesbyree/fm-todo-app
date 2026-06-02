import { type ComponentPropsWithoutRef } from "react";

import { useThemeStore } from "../stores/theme.store";

export default function ThemeProviders(props: ComponentPropsWithoutRef<"div">) {
  const theme = useThemeStore((s) => s.theme);

  return <div className={theme}>{props.children}</div>;
}
