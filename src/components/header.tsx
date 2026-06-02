import ThemeToggler from "./theme-toggler";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 pt-9 lg:pt-20 pb-4 lg:px-0 lg:max-w-xl lg:mx-auto w-full">
      <h1 className="text-2xl tracking-[8px] text-gray-50 font-semibold lg:text-4xl">TODO</h1>
      <ThemeToggler />
    </header>
  );
}
