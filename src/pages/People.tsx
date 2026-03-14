import { useState, useMemo } from "react";
import PageMeta from "../components/common/PageMeta";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../components/ui/table";

const EMPLOYEES = [
  {
    id: 1,
    name: "Cebile Magudulela",
    email: "cebile@brocabs.co.za",
    role: "Admin",
    group: "Executives",
    status: "active" as const,
  },
  {
    id: 2,
    name: "John Smith",
    email: "john.smith@brocabs.co.za",
    role: "Sustainability Manager",
    group: "Executives",
    status: "active" as const,
  },
  {
    id: 3,
    name: "Sarah Johnson",
    email: "sarah.j@brocabs.co.za",
    role: "Employee",
    group: "Administration",
    status: "active" as const,
  },
  {
    id: 4,
    name: "Mike Wilson",
    email: "mike.wilson@brocabs.co.za",
    role: "Admin, Reviewer",
    group: "Administration",
    status: "not_joined" as const,
  },
  {
    id: 5,
    name: "Emma Brown",
    email: "emma.brown@brocabs.co.za",
    role: "Employee",
    group: "Executives",
    status: "not_joined" as const,
  },
  {
    id: 6,
    name: "David Chen",
    email: "david.chen@brocabs.co.za",
    role: "Manager",
    group: "Engineering",
    status: "active" as const,
  },
  {
    id: 7,
    name: "Lisa Anderson",
    email: "lisa.a@brocabs.co.za",
    role: "Employee",
    group: "Sales",
    status: "active" as const,
  },
  {
    id: 8,
    name: "Robert Taylor",
    email: "robert.t@brocabs.co.za",
    role: "Manager",
    group: "Marketing",
    status: "not_joined" as const,
  },
];

const UNIQUE_ROLES = [...new Set(EMPLOYEES.map((e) => e.role))];
const UNIQUE_GROUPS = [...new Set(EMPLOYEES.map((e) => e.group))];

export default function People() {
  const [selected, setSelected] = useState<Set<number>>(new Set());

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPeopleFilter, setSelectedPeopleFilter] = useState<string>("all");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [selectedGroup, setSelectedGroup] = useState<string>("all");

  // Dropdown states
  const [peopleDropdownOpen, setPeopleDropdownOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [groupDropdownOpen, setGroupDropdownOpen] = useState(false);

  // Filtered employees
  const filteredEmployees = useMemo(() => {
    return EMPLOYEES.filter((employee) => {
      // Search filter
      const matchesSearch =
        searchQuery === "" ||
        employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchQuery.toLowerCase());

      // People filter (all, active, not_joined)
      const matchesPeopleFilter =
        selectedPeopleFilter === "all" ||
        (selectedPeopleFilter === "active" && employee.status === "active") ||
        (selectedPeopleFilter === "not_joined" && employee.status === "not_joined");

      // Role filter
      const matchesRole =
        selectedRole === "all" || employee.role === selectedRole;

      // Group filter
      const matchesGroup =
        selectedGroup === "all" || employee.group === selectedGroup;

      return matchesSearch && matchesPeopleFilter && matchesRole && matchesGroup;
    });
  }, [searchQuery, selectedPeopleFilter, selectedRole, selectedGroup]);

  const activeCount = filteredEmployees.filter((e) => e.status === "active").length;
  const totalCount = filteredEmployees.length;

  const toggleAll = () => {
    if (selected.size === filteredEmployees.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filteredEmployees.map((e) => e.id)));
    }
  };

  const toggleOne = (id: number) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const closeAllDropdowns = () => {
    setPeopleDropdownOpen(false);
    setRoleDropdownOpen(false);
    setGroupDropdownOpen(false);
  };

  return (
    <>
      <PageMeta
        title="People | Uber for Business"
        description="Manage people and team members."
      />
      <div className="space-y-6">
        {/* Header: title + actions */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            People
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              <svg
                className="h-4 w-4 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
              Add People
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              <svg
                className="h-4 w-4 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              Invitation tips
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
            >
              <svg
                className="h-4 w-4 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
              Invite link
              <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" />
            </button>
            <button
              type="button"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-gray-900 hover:bg-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
              aria-label="More options"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Active employees summary */}
        {/* Active employees stats */}
        <div className="space-y-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Active employees
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left: Count */}
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {activeCount} / {totalCount}
            </p>
            {/* Right: Legend */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-[#7ED698]" />
                <span className="text-sm text-gray-700 dark:text-gray-300">Active</span>
                <button
                  type="button"
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  aria-label="Info"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-[#F5D062]" />
                <span className="text-sm text-gray-700 dark:text-gray-300">Awaiting Approval</span>
                <button
                  type="button"
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  aria-label="Info"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-[#F56565]" />
                <span className="text-sm text-gray-700 dark:text-gray-300">Not joined</span>
                <button
                  type="button"
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  aria-label="Info"
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          {/* Stacked bar */}
          <div className="flex h-3 w-full overflow-hidden rounded-full">
            <div
              className="bg-[#7ED698] transition-all"
              style={{ width: "70%" }}
            />
            {/* <div
              className="bg-[#F5D062] transition-all"
              style={{ width: "20%" }}
            /> */}
            <div
              className="bg-[#F56565] transition-all"
              style={{ width: "30%" }}
            />
          </div>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative sm:w-64">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email"
              className="w-full rounded-full bg-[#E7E7FF] py-2 pl-9 pr-4 text-sm text-gray-900 placeholder:text-gray-500 focus:bg-[#B1B0FF] focus:outline-none dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-gray-700"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {/* All people filter */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  closeAllDropdowns();
                  setPeopleDropdownOpen(!peopleDropdownOpen);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                  selectedPeopleFilter !== "all"
                    ? "bg-[#5E29FF] text-white"
                    : "bg-[#E7E7FF] text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                }`}
              >
                {selectedPeopleFilter === "all"
                  ? "All people"
                  : selectedPeopleFilter === "active"
                  ? "Active"
                  : "Not joined"}
                <svg
                  className="h-4 w-4 shrink-0"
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
              {peopleDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setPeopleDropdownOpen(false)}
                  />
                  <div className="absolute left-0 top-full z-20 mt-1 min-w-[160px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                    {[
                      { value: "all", label: "All people" },
                      { value: "active", label: "Active" },
                      { value: "not_joined", label: "Not joined" },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setSelectedPeopleFilter(option.value);
                          setPeopleDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-sm ${
                          selectedPeopleFilter === option.value
                            ? "bg-[#E7E7FF] text-gray-900 dark:bg-gray-700 dark:text-white"
                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Role filter */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  closeAllDropdowns();
                  setRoleDropdownOpen(!roleDropdownOpen);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                  selectedRole !== "all"
                    ? "bg-[#5E29FF] text-white"
                    : "bg-[#E7E7FF] text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                }`}
              >
                {selectedRole === "all" ? "Role" : selectedRole}
                <svg
                  className="h-4 w-4 shrink-0"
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
              {roleDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setRoleDropdownOpen(false)}
                  />
                  <div className="absolute left-0 top-full z-20 mt-1 max-h-64 min-w-[180px] overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRole("all");
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-sm ${
                        selectedRole === "all"
                          ? "bg-[#E7E7FF] text-gray-900 dark:bg-gray-700 dark:text-white"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      All Roles
                    </button>
                    {UNIQUE_ROLES.map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => {
                          setSelectedRole(role);
                          setRoleDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-sm ${
                          selectedRole === role
                            ? "bg-[#E7E7FF] text-gray-900 dark:bg-gray-700 dark:text-white"
                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Groups filter */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  closeAllDropdowns();
                  setGroupDropdownOpen(!groupDropdownOpen);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                  selectedGroup !== "all"
                    ? "bg-[#5E29FF] text-white"
                    : "bg-[#E7E7FF] text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                }`}
              >
                {selectedGroup === "all" ? "Groups" : selectedGroup}
                <svg
                  className="h-4 w-4 shrink-0"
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
              {groupDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setGroupDropdownOpen(false)}
                  />
                  <div className="absolute left-0 top-full z-20 mt-1 max-h-64 min-w-[160px] overflow-y-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGroup("all");
                        setGroupDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left text-sm ${
                        selectedGroup === "all"
                          ? "bg-[#E7E7FF] text-gray-900 dark:bg-gray-700 dark:text-white"
                          : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      All Groups
                    </button>
                    {UNIQUE_GROUPS.map((group) => (
                      <button
                        key={group}
                        type="button"
                        onClick={() => {
                          setSelectedGroup(group);
                          setGroupDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-sm ${
                          selectedGroup === group
                            ? "bg-[#E7E7FF] text-gray-900 dark:bg-gray-700 dark:text-white"
                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                        }`}
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden border-y border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow className="border-b border-gray-200 bg-gray-50/80 dark:border-gray-700 dark:bg-gray-800/80">
                <TableCell
                  isHeader
                  className="w-10 px-4 py-3"
                >
                  <input
                    type="checkbox"
                    checked={filteredEmployees.length > 0 && selected.size === filteredEmployees.length}
                    onChange={toggleAll}
                    className="h-4 w-4 rounded border-gray-300 text-gray-600 focus:ring-gray-500"
                  />
                </TableCell>
                <TableCell
                  isHeader
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                >
                  Name
                </TableCell>
                <TableCell
                  isHeader
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                >
                  Role
                </TableCell>
                <TableCell
                  isHeader
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                >
                  Group
                </TableCell>
                <TableCell
                  isHeader
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                >
                  Status
                </TableCell>
                <TableCell
                  isHeader
                  className="w-24 px-4 py-3"
                  aria-label="Actions"
                >
                  &nbsp;
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-gray-100 last:border-0 dark:border-gray-700"
                >
                  <TableCell className="w-10 px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.has(row.id)}
                      onChange={() => toggleOne(row.id)}
                      className="h-4 w-4 rounded border-gray-300 text-gray-600 focus:ring-gray-500"
                    />
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {row.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {row.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                    {row.role}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                    {row.group}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    {row.status === "active" ? (
                      <span className="inline-flex items-center rounded-md bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-md bg-red-600 px-2.5 py-0.5 text-xs font-medium text-white dark:bg-red-700">
                        Not joined
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="w-24 px-4 py-3">
                    {row.status === "active" ? (
                      <button
                        type="button"
                        className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                        aria-label="Edit"
                      >
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                          />
                        </svg>
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="text-sm font-medium text-gray-700 hover:underline dark:text-gray-300"
                      >
                        &gt; Invite
                      </button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between border-t border-gray-200 px-4 py-2 dark:border-gray-700">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              25 Rows
              <svg
                className="h-4 w-4"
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
          </div>
        </div>
      </div>
    </>
  );
}
