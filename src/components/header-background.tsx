import mobileBgLight from "../assets/images/bg-mobile-light.jpg";
import mobileBgDark from "../assets/images/bg-mobile-dark.jpg";
import desktopBgLight from "../assets/images/bg-desktop-light.jpg";
import desktopBgDark from "../assets/images/bg-desktop-dark.jpg";

export default function HeaderBackground() {
  return (
    <div className="absolute top-0 left-0 z-10 h-50 lg:h-70 w-full overflow-hidden">
      {/* Mobile Backgrounds (< 1024px) */}
      <img src={mobileBgLight} aria-hidden="true" alt="" className="pointer-events-none block h-full w-full object-cover dark:hidden lg:hidden" />
      <img src={mobileBgDark} aria-hidden="true" alt="" className="pointer-events-none hidden h-full w-full object-cover dark:block lg:hidden dark:lg:hidden" />

      {/* Desktop Backgrounds (≥ 1024px) */}
      <img src={desktopBgLight} aria-hidden="true" alt="" className="pointer-events-none hidden h-full w-full object-cover lg:block lg:dark:hidden" />
      <img src={desktopBgDark} aria-hidden="true" alt="" className="pointer-events-none hidden h-full w-full object-cover lg:dark:block" />
    </div>
  );
}
