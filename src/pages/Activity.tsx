import { useState, useMemo } from "react";
import { Link } from "react-router";
import PageMeta from "../components/common/PageMeta";

type ActivityTab = "all" | "reviewed";
type PeopleFilter = "all" | "review-group";

interface Activity {
  id: number;
  type: "trip" | "meal";
  employeeName: string;
  employeeEmail: string;
  date: string;
  amount: string;
  location: string;
  program: string;
  description: string;
  status: "pending" | "approved" | "flagged";
  isReviewed: boolean;
  isSuggested: boolean;
  reviewGroup: boolean;
}

const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 1,
    type: "trip",
    employeeName: "Cebile Magudulela",
    employeeEmail: "cebile@brocabs.co.za",
    date: "2026-03-08",
    amount: "ZAR 245.00",
    location: "Johannesburg",
    program: "Travel",
    description: "Airport transfer - O.R. Tambo to Sandton",
    status: "pending",
    isReviewed: false,
    isSuggested: true,
    reviewGroup: true,
  },
  {
    id: 2,
    type: "meal",
    employeeName: "John Smith",
    employeeEmail: "john.smith@brocabs.co.za",
    date: "2026-03-07",
    amount: "ZAR 189.50",
    location: "Cape Town",
    program: "Meal",
    description: "Business lunch at Waterfront",
    status: "approved",
    isReviewed: true,
    isSuggested: false,
    reviewGroup: false,
  },
  {
    id: 3,
    type: "trip",
    employeeName: "Sarah Johnson",
    employeeEmail: "sarah.j@brocabs.co.za",
    date: "2026-03-06",
    amount: "ZAR 320.00",
    location: "Durban",
    program: "Travel",
    description: "Client meeting - Umhlanga to CBD",
    status: "pending",
    isReviewed: false,
    isSuggested: false,
    reviewGroup: true,
  },
  {
    id: 4,
    type: "meal",
    employeeName: "Mike Wilson",
    employeeEmail: "mike.wilson@brocabs.co.za",
    date: "2026-03-05",
    amount: "ZAR 156.00",
    location: "Pretoria",
    program: "Meal",
    description: "Team dinner",
    status: "flagged",
    isReviewed: false,
    isSuggested: false,
    reviewGroup: false,
  },
  {
    id: 5,
    type: "trip",
    employeeName: "Emma Brown",
    employeeEmail: "emma.brown@brocabs.co.za",
    date: "2026-03-04",
    amount: "ZAR 178.00",
    location: "Johannesburg",
    program: "Travel",
    description: "Office commute - Randburg to Sandton",
    status: "approved",
    isReviewed: false,
    isSuggested: false,
    reviewGroup: true,
  },
  {
    id: 6,
    type: "meal",
    employeeName: "David Chen",
    employeeEmail: "david.chen@brocabs.co.za",
    date: "2026-03-03",
    amount: "ZAR 210.00",
    location: "Cape Town",
    program: "Meal",
    description: "Client entertainment",
    status: "pending",
    isReviewed: false,
    isSuggested: false,
    reviewGroup: false,
  },
];

const LOCATIONS = ["All Locations", "Johannesburg", "Cape Town", "Durban", "Pretoria"];
const PROGRAMS = ["All Programs", "Travel", "Meal"];

export default function Activity() {
  const [activeTab, setActiveTab] = useState<ActivityTab>("all");
  const [peopleFilter, setPeopleFilter] = useState<PeopleFilter>("all");
  const [activities, setActivities] = useState<Activity[]>(INITIAL_ACTIVITIES);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedProgram, setSelectedProgram] = useState("All Programs");
  const [fromDate, setFromDate] = useState("2026-02-01");
  const [toDate, setToDate] = useState("2026-03-10");

  // Dropdown states
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [programDropdownOpen, setProgramDropdownOpen] = useState(false);

  // Modal states
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  // Filtered activities
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      // Tab filter
      if (activeTab === "reviewed" && !activity.isReviewed) return false;
      if (activeTab === "all" && activity.isReviewed) return false;

      // People filter
      if (peopleFilter === "review-group" && !activity.reviewGroup) return false;

      // Search filter
      const matchesSearch =
        searchQuery === "" ||
        activity.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.employeeEmail.toLowerCase().includes(searchQuery.toLowerCase());

      // Location filter
      const matchesLocation =
        selectedLocation === "All Locations" || activity.location === selectedLocation;

      // Program filter
      const matchesProgram =
        selectedProgram === "All Programs" || activity.program === selectedProgram;

      // Date filter
      const activityDate = new Date(activity.date);
      const from = new Date(fromDate);
      const to = new Date(toDate);
      const matchesDate = activityDate >= from && activityDate <= to;

      return matchesSearch && matchesLocation && matchesProgram && matchesDate;
    });
  }, [activities, activeTab, peopleFilter, searchQuery, selectedLocation, selectedProgram, fromDate, toDate]);

  const suggestedTrips = activities.filter((a) => a.isSuggested && !a.isReviewed);
  const reviewedCount = activities.filter((a) => a.isReviewed).length;

  const handleApprove = (id: number) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "approved", isReviewed: true, isSuggested: false } : a
      )
    );
    setReviewModalOpen(false);
    setDetailModalOpen(false);
  };

  const handleFlag = (id: number) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "flagged", isReviewed: true, isSuggested: false } : a
      )
    );
    setReviewModalOpen(false);
    setDetailModalOpen(false);
  };

  const openDetailModal = (activity: Activity) => {
    setSelectedActivity(activity);
    setDetailModalOpen(true);
  };

  const closeAllDropdowns = () => {
    setDateDropdownOpen(false);
    setLocationDropdownOpen(false);
    setProgramDropdownOpen(false);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-ZA", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <>
      <PageMeta
        title="Activity | Uber for Business"
        description="View and review your organization's trips and meals activity."
      />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          Activity
        </h1>

        {/* Reports info banner */}
        <div className="flex flex-col gap-4 rounded-xl bg-[#F3F3FF] p-4 dark:bg-gray-800/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E0E0FF] text-[#6366F1] dark:bg-gray-700 dark:text-gray-400">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </span>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Now you can create, manage and customize your reports. Access the
              new reporting experience from the reports page.
            </p>
          </div>
          <Link
            to="/reports"
            className="shrink-0 rounded-full bg-[#E7E7FF] px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
          >
            Take me there
          </Link>
        </div>

        {/* Activity tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex gap-6" aria-label="Activity tabs">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`whitespace-nowrap border-b-2 py-3 text-sm font-medium transition-colors ${
                activeTab === "all"
                  ? "border-gray-900 text-gray-900 dark:border-white dark:text-white"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              All Activity
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reviewed")}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 py-3 text-sm font-medium transition-colors ${
                activeTab === "reviewed"
                  ? "border-gray-900 text-gray-900 dark:border-white dark:text-white"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              Reviewed Activity
              {reviewedCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#5E29FF] px-1.5 text-xs font-medium text-white">
                  {reviewedCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Sub-tabs: All people / Review group */}
        {activeTab === "all" && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPeopleFilter("all")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                peopleFilter === "all"
                  ? "bg-[#5E29FF] text-white"
                  : "bg-[#E7E7FF] text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              All people
            </button>
            <button
              type="button"
              onClick={() => setPeopleFilter("review-group")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                peopleFilter === "review-group"
                  ? "bg-[#5E29FF] text-white"
                  : "bg-[#E7E7FF] text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Review group
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Search by name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-full bg-[#E7E7FF] px-4 py-2 text-sm text-gray-900 placeholder:text-gray-500 focus:bg-[#B1B0FF] focus:outline-none dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-gray-700"
          />

          {/* Date Range Filter */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                closeAllDropdowns();
                setDateDropdownOpen(!dateDropdownOpen);
              }}
              className="inline-flex min-w-[200px] items-center justify-between gap-2 rounded-full bg-[#E7E7FF] px-4 py-2 text-sm font-medium text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
            >
              {formatDate(fromDate)} - {formatDate(toDate)}
              <svg
                className="h-4 w-4 shrink-0 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {dateDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setDateDropdownOpen(false)} />
                <div className="absolute left-0 top-full z-20 mt-1 min-w-[280px] rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">From</label>
                      <input
                        type="date"
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">To</label>
                      <input
                        type="date"
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setDateDropdownOpen(false)}
                      className="w-full rounded-lg bg-[#5E29FF] px-3 py-2 text-sm font-medium text-white hover:bg-[#6B50FF]"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Location Filter */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                closeAllDropdowns();
                setLocationDropdownOpen(!locationDropdownOpen);
              }}
              className={`inline-flex min-w-[140px] items-center justify-between gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                selectedLocation !== "All Locations"
                  ? "bg-[#5E29FF] text-white"
                  : "bg-[#E7E7FF] text-gray-500 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
              }`}
            >
              {selectedLocation === "All Locations" ? "Location" : selectedLocation}
              <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {locationDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLocationDropdownOpen(false)} />
                <div className="absolute left-0 top-full z-20 mt-1 min-w-[160px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                  {LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(loc);
                        setLocationDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-sm ${
                        selectedLocation === loc
                          ? "bg-[#E7E7FF] text-gray-900 dark:bg-gray-700 dark:text-white"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Program Filter */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                closeAllDropdowns();
                setProgramDropdownOpen(!programDropdownOpen);
              }}
              className={`inline-flex min-w-[140px] items-center justify-between gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                selectedProgram !== "All Programs"
                  ? "bg-[#5E29FF] text-white"
                  : "bg-[#E7E7FF] text-gray-500 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
              }`}
            >
              {selectedProgram === "All Programs" ? "Program" : selectedProgram}
              <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {programDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setProgramDropdownOpen(false)} />
                <div className="absolute left-0 top-full z-20 mt-1 min-w-[140px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                  {PROGRAMS.map((prog) => (
                    <button
                      key={prog}
                      type="button"
                      onClick={() => {
                        setSelectedProgram(prog);
                        setProgramDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-sm ${
                        selectedProgram === prog
                          ? "bg-[#E7E7FF] text-gray-900 dark:bg-gray-700 dark:text-white"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      {prog}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Suggested trips banner */}
        {suggestedTrips.length > 0 && activeTab === "all" && (
          <div className="flex flex-col gap-4 rounded-xl bg-[#E7E7FF] p-4 dark:bg-gray-800/50 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D0D0FF] text-[#5E29FF] dark:bg-gray-700 dark:text-gray-400">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </span>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-200">
                You have {suggestedTrips.length} suggested trip{suggestedTrips.length > 1 ? "s" : ""} to review.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReviewModalOpen(true)}
              className="shrink-0 rounded-full bg-[#5E29FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF] dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
            >
              Review trips
            </button>
          </div>
        )}

        {/* Activity List */}
        {filteredActivities.length > 0 ? (
          <div className="space-y-3">
            {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                onClick={() => openDetailModal(activity)}
                className="flex cursor-pointer flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      activity.type === "trip"
                        ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                        : "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                    }`}
                  >
                    {activity.type === "trip" ? (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {activity.employeeName}
                      </p>
                      {activity.isSuggested && (
                        <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                          Suggested
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          activity.status === "approved"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                            : activity.status === "flagged"
                            ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                        }`}
                      >
                        {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {activity.description}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {formatDate(activity.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {activity.location}
                      </span>
                      <span className="rounded-full bg-[#E7E7FF] px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                        {activity.program}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {activity.amount}
                  </p>
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white py-16 dark:border-gray-700 dark:bg-gray-800/30">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E7E7FF] text-[#5E29FF] dark:bg-gray-700 dark:text-gray-400">
              <svg
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
            </span>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              No Activity
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              No trips or meals found matching your filters
            </p>
          </div>
        )}

        {/* Review Suggested Trips Modal */}
        {reviewModalOpen && suggestedTrips.length > 0 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={() => setReviewModalOpen(false)} />
            <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Review Suggested Trips
                </h3>
                <button
                  type="button"
                  onClick={() => setReviewModalOpen(false)}
                  className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4">
                {suggestedTrips.map((trip) => (
                  <div key={trip.id} className="rounded-xl border border-gray-200 p-4 dark:border-gray-700">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {trip.employeeName}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{trip.description}</p>
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(trip.date)} • {trip.location}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{trip.amount}</p>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleApprove(trip.id)}
                        className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleFlag(trip.id)}
                        className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                      >
                        Flag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Activity Detail Modal */}
        {detailModalOpen && selectedActivity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => {
                setDetailModalOpen(false);
                setSelectedActivity(null);
              }}
            />
            <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Activity Details
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setDetailModalOpen(false);
                    setSelectedActivity(null);
                  }}
                  className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      selectedActivity.type === "trip"
                        ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                        : "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                    }`}
                  >
                    {selectedActivity.type === "trip" ? (
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                      </svg>
                    ) : (
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {selectedActivity.type === "trip" ? "Trip" : "Meal"}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedActivity.amount}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 rounded-lg bg-gray-50 p-4 dark:bg-gray-700/50">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Employee</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{selectedActivity.employeeName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Email</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{selectedActivity.employeeEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Date</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(selectedActivity.date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Location</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{selectedActivity.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Program</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{selectedActivity.program}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Description</span>
                    <span className="max-w-[60%] text-right text-sm font-medium text-gray-900 dark:text-white">{selectedActivity.description}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        selectedActivity.status === "approved"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                          : selectedActivity.status === "flagged"
                          ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                          : "bg-gray-100 text-gray-600 dark:bg-gray-600 dark:text-gray-300"
                      }`}
                    >
                      {selectedActivity.status.charAt(0).toUpperCase() + selectedActivity.status.slice(1)}
                    </span>
                  </div>
                </div>

                {!selectedActivity.isReviewed && (
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleApprove(selectedActivity.id)}
                      className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFlag(selectedActivity.id)}
                      className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Flag
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
