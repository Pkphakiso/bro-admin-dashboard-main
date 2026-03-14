import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import Backdrop from "./Backdrop";
import AppSidebar from "./AppSidebar";

const HEADER_HEIGHT = "56px";

const LayoutContent: React.FC = () => {
  const { isExpanded, isHovered } = useSidebar();
  const sidebarExpanded = isExpanded || isHovered;

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
      <AppHeader />
      <div className="relative flex flex-1 min-h-0">
        <AppSidebar headerHeight={HEADER_HEIGHT} />
        <Backdrop />
        <main className="flex-1 min-w-0 min-h-0 overflow-auto">
          <div
            className={`h-full min-h-full transition-[margin] duration-300 ${
              sidebarExpanded ? "lg:ml-[260px]" : "lg:ml-[90px]"
            }`}
          >
            <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6 min-h-full bg-white dark:bg-gray-900">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const AppLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
};

export default AppLayout;
