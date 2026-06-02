import Homepage from "./app/homepage";
import ThemeProviders from "./providers/theme.providers";

export default function App() {
  return (
    <ThemeProviders>
      <Homepage />
    </ThemeProviders>
  );
}
