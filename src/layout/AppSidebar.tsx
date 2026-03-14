import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useSidebar } from "../context/SidebarContext";
import {
  CalenderIcon,
  ChevronDownIcon,
  DollarLineIcon,
  GridIcon,
  GroupIcon,
  LockIcon,
  PieChartIcon,
} from "../icons";

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string }[];
};

// Simple inline icons for items that don't have exact matches
const BriefcaseIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const BagIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);
const TicketIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
  </svg>
);
const GiftIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
  </svg>
);
const HeadsetIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 7a7 7 0 01-7-7V8a7 7 0 0114 0v4a7 7 0 01-7 7z" />
  </svg>
);
const GlobeIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 002.5-2.5V3.935M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const ChartLineIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4v16" />
  </svg>
);
const LeafIcon = () => (
  <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const primaryNav: NavItem[] = [
  { name: "Home", icon: <GridIcon />, path: "/dashboard" },
  { name: "Travel program", icon: <BriefcaseIcon />, path: "#" },
  { name: "Meal program", icon: <BagIcon />, path: "#" },
  { name: "Vouchers", icon: <TicketIcon />, path: "#" },
  { name: "Gift cards", icon: <GiftIcon />, path: "#" },
  { name: "Central", icon: <HeadsetIcon />, path: "#" },
];

const secondaryNav: NavItem[] = [
  { name: "Programs", icon: <GlobeIcon />, path: "#" },
  { name: "Activity", icon: <CalenderIcon />, path: "/activity" },
  { name: "Reports", icon: <PieChartIcon />, path: "/reports" },
  {
    name: "Team",
    icon: <GroupIcon />,
    subItems: [
      { name: "People", path: "/people" },
      { name: "Groups", path: "/groups" },
    ],
  },
  { name: "Billing", icon: <DollarLineIcon />, path: "/billing" },
  { name: "Security", icon: <LockIcon />, path: "#" },
  { name: "Insights", icon: <ChartLineIcon />, path: "/insights" },
  { name: "Sustainability", icon: <LeafIcon />, path: "#" },
];

interface AppSidebarProps {
  headerHeight?: string;
}

const AppSidebar: React.FC<AppSidebarProps> = ({ headerHeight = "56px" }) => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();
  const [openTeam, setOpenTeam] = useState(false);
  const subRef = useRef<HTMLDivElement>(null);
  const [subHeight, setSubHeight] = useState(0);

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname]
  );

  useEffect(() => {
    if (subRef.current) setSubHeight(subRef.current.scrollHeight);
  }, [openTeam]);

  useEffect(() => {
    if (location.pathname === "/people" || location.pathname === "/groups") {
      setOpenTeam(true);
    }
  }, [location.pathname]);

  const expanded = isExpanded || isHovered || isMobileOpen;
  const width = expanded ? 260 : 90;

  const linkClass = (path: string) =>
    `flex items-center w-full gap-3 px-3 py-2.5 text-sm font-medium rounded-r-lg transition-colors ${
      isActive(path)
        ? "bg-[#E7E7FF] text-gray-900 border-l-4 border-[#5500FF] dark:bg-gray-700 dark:text-white dark:border-gray-500"
        : "text-gray-800 hover:bg-[#E7E7FF] dark:text-gray-200 dark:hover:bg-gray-700 border-l-4 border-#5500FF"
    }`;

  return (
    <aside
      className={`fixed left-0 z-50 flex flex-col overflow-y-auto border-r border-gray-200 bg-gray-100 shadow-sm transition-[width,transform] duration-300 ease-in-out dark:border-gray-700 dark:bg-gray-800 no-scrollbar ${
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0`}
      style={{
        top: headerHeight,
        width: `${width}px`,
        height: `calc(100vh - ${headerHeight})`,
      }}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <nav className="flex flex-col gap-0.5 p-3 lg:translate-x-0">
        {primaryNav.map((item) =>
          item.path ? (
            <Link
              key={item.name}
              to={item.path}
              className={`${linkClass(item.path)} ${!expanded ? "justify-center px-0" : ""}`}
            >
              <span className="flex shrink-0 [&_svg]:size-6 text-gray-600 dark:text-gray-400">
                {item.icon}
              </span>
              {expanded && <span>{item.name}</span>}
            </Link>
          ) : null
        )}

        <div className="my-2 border-t border-gray-200 dark:border-gray-600" />

        {secondaryNav.map((item) =>
          item.subItems ? (
            <div key={item.name}>
              <button
                type="button"
                onClick={() => setOpenTeam(!openTeam)}
                className={`flex items-center w-full gap-3 px-3 py-2.5 text-sm font-medium rounded-r-lg transition-colors border-l-4 border-transparent text-gray-800 hover:bg-gray-200 dark:text-gray-200 dark:hover:bg-gray-700 ${
                  !expanded ? "justify-center px-0" : ""
                }`}
              >
                <span className="flex shrink-0 [&_svg]:size-6 text-gray-600 dark:text-gray-400">
                  {item.icon}
                </span>
                {expanded && (
                  <>
                    <span className="flex-1 text-left">{item.name}</span>
                    <ChevronDownIcon
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        openTeam ? "rotate-180" : ""
                      }`}
                    />
                  </>
                )}
              </button>
              {expanded && (
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ height: openTeam ? subHeight : 0 }}
                >
                  <div ref={subRef} className="pl-4 pb-1">
                    {item.subItems.map((sub) => (
                      <Link
                        key={sub.name}
                        to={sub.path}
                        className={`block py-2 pl-6 text-sm font-medium rounded-r-lg ${linkClass(sub.path)}`}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            item.path && (
              <Link
                key={item.name}
                to={item.path}
                className={`${linkClass(item.path)} ${!expanded ? "justify-center px-0" : ""}`}
              >
                <span className="flex shrink-0 [&_svg]:size-6 text-gray-600 dark:text-gray-400">
                  {item.icon}
                </span>
                {expanded && <span>{item.name}</span>}
              </Link>
            )
          )
        )}
      </nav>
    </aside>
  );
};

export default AppSidebar;
