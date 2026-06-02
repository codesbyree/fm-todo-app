import ThemeToggler from "./theme-toggler";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 pt-9 pb-4">
      <h1 className="text-2xl tracking-[8px] text-gray-50 font-semibold">TODO</h1>
      <ThemeToggler />
    </header>
  );
}
