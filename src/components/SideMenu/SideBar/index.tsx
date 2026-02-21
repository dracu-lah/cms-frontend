import { useEffect, useState } from "react";
import MenuItems from "../menuItems";
import { Button } from "@/components/ui/button";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import useAuthStore from "@/store/useAuthStore"; // Added import

const SideBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const storedState = localStorage.getItem("sidebar-collapsed");
    return storedState ? JSON.parse(storedState) : false;
  });

  const { data: userData } = useAuthStore(); // Fetch user data
  const username = userData?.username;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === ";") {
        e.preventDefault();
        setIsCollapsed((prev: boolean) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", JSON.stringify(isCollapsed));
  }, [isCollapsed]);

  return (
    <TooltipProvider delayDuration={0}>
      <div
        className={cn(
          "sticky top-14 hidden border-r bg-card   flex-col transition-all duration-300 ease-in-out lg:flex",
          isCollapsed ? "min-w-14" : "min-w-64",
        )}
      >
        <div
          className={cn(
            "flex items-center h-14 border-b px-3",
            isCollapsed ? "justify-center" : "justify-between", // Changed to justify-between
          )}
        >
          {!isCollapsed &&
            username && ( // Conditionally render username
              <div className="flex-1 text-sm font-medium text-muted-foreground truncate mr-2">
                Hi, {username}
              </div>
            )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsCollapsed((prev: boolean) => !prev)}
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
              >
                {isCollapsed ? (
                  <PanelLeftOpen size={18} />
                ) : (
                  <PanelLeftClose size={18} />
                )}
                <span className="sr-only">Toggle Sidebar</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Toggle Sidebar (Ctrl + ;)</p>
            </TooltipContent>
          </Tooltip>
        </div>

        <div className="flex h-[calc(100vh-7rem)] overflow-auto flex-col gap-1 py-2">
          <MenuItems isCollapsed={isCollapsed} />
        </div>
      </div>
    </TooltipProvider>
  );
};

export default SideBar;
