import Logo from "./Logo";
import { SideSheet } from "../SideMenu/SideSheet";
import { isTesting } from "@/utils/constants";
import RouteSearch from "./RouteSearch";
import { ModeToggle } from "../Theme/mode-toggle";
import UserProfileDropdown from "./UserProfileDropDown";
import useAuthStore from "@/store/useAuthStore";

const Header = () => {
  const { accessToken } = useAuthStore();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 h-16">
      <div className="flex h-14 items-center px-4 md:px-6">
        {/* Left Section: Mobile Menu & Logo */}
        <div className="flex items-center gap-2 md:gap-4 mr-4">
          {accessToken && (
            <div className="lg:hidden">
              <SideSheet />
            </div>
          )}
          <Logo />
        </div>

        {isTesting && (
          <div className="hidden md:flex items-center justify-center rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
            Test Mode
          </div>
        )}

        {/* Center/Right Section */}
        <div className="flex flex-1 items-center  space-x-2 justify-end">
          {/* Search (Takes available space on mobile, fixed on desktop) */}

          {/* Actions */}
          <div className="flex items-center gap-2">
            {accessToken && <RouteSearch />}
            <ModeToggle />
            {accessToken && <UserProfileDropdown />}
          </div>
        </div>
      </div>

      {/* Mobile Test Banner */}
      {isTesting && (
        <div className="md:hidden w-full bg-destructive/90 text-destructive-foreground text-[10px] text-center py-0.5 font-semibold tracking-wider uppercase">
          Test Instance
        </div>
      )}
    </header>
  );
};

export default Header;
