import { useState } from "react";
import PageMeta from "../components/common/PageMeta";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../components/ui/table";

interface Group {
  id: number;
  name: string;
  employees: number;
  programs: string[];
}

const INITIAL_GROUPS: Group[] = [
  { id: 1, name: "Administration", employees: 2, programs: ["Meal"] },
  { id: 2, name: "Executives", employees: 5, programs: ["Meal"] },
  { id: 3, name: "Engineering", employees: 12, programs: ["Meal", "Travel"] },
  { id: 4, name: "Sales", employees: 8, programs: ["Travel"] },
  { id: 5, name: "Marketing", employees: 6, programs: ["Meal", "Travel"] },
  { id: 6, name: "Human Resources", employees: 4, programs: ["Meal"] },
  { id: 7, name: "Finance", employees: 7, programs: ["Meal", "Travel"] },
];

const AVAILABLE_PROGRAMS = ["Meal", "Travel", "Commute", "Events"];

export default function Groups() {
  const [groups, setGroups] = useState<Group[]>(INITIAL_GROUPS);
  const [modalOpen, setModalOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({
    name: "",
    programs: [] as string[],
  });

  const handleCreateGroup = () => {
    if (newGroup.name.trim()) {
      const group: Group = {
        id: Date.now(),
        name: newGroup.name.trim(),
        employees: 0,
        programs: newGroup.programs,
      };
      setGroups([...groups, group]);
      setNewGroup({ name: "", programs: [] });
      setModalOpen(false);
    }
  };

  const toggleProgram = (program: string) => {
    setNewGroup((prev) => ({
      ...prev,
      programs: prev.programs.includes(program)
        ? prev.programs.filter((p) => p !== program)
        : [...prev.programs, program],
    }));
  };

  return (
    <>
      <PageMeta
        title="Groups | Uber for Business"
        description="Manage groups within your organization."
      />
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
          Groups
        </h1>

        {/* Header: count + Create Group */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {groups.length} Groups
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-lg bg-[#5E29FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF] dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
          >
            Create Group
          </button>
        </div>

        {/* Table */}
        <div className="overflow-hidden border-y border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow className="border-b border-gray-200 bg-gray-50/80 dark:border-gray-700 dark:bg-gray-800/80">
                <TableCell
                  isHeader
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                >
                  Group name
                </TableCell>
                <TableCell
                  isHeader
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                >
                  Employees
                </TableCell>
                <TableCell
                  isHeader
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                >
                  Programs
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {groups.map((group) => (
                <TableRow
                  key={group.id}
                  className="border-b border-gray-100 last:border-0 dark:border-gray-700"
                >
                  <TableCell className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                    {group.name}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                    {group.employees}
                  </TableCell>
                  <TableCell className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {group.programs.map((program) => (
                        <span
                          key={program}
                          className="inline-flex items-center rounded-full bg-[#E7E7FF] px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                        >
                          {program}
                        </span>
                      ))}
                    </div>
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

        {/* Create Group Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => {
                setModalOpen(false);
                setNewGroup({ name: "", programs: [] });
              }}
            />
            <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Create Group
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setNewGroup({ name: "", programs: [] });
                  }}
                  className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-5">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Group Name
                  </label>
                  <input
                    type="text"
                    value={newGroup.name}
                    onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                    placeholder="Enter group name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Programs
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_PROGRAMS.map((program) => (
                      <button
                        key={program}
                        type="button"
                        onClick={() => toggleProgram(program)}
                        className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                          newGroup.programs.includes(program)
                            ? "bg-[#5E29FF] text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                        }`}
                      >
                        {program}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      setNewGroup({ name: "", programs: [] });
                    }}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleCreateGroup}
                    disabled={!newGroup.name.trim()}
                    className="flex-1 rounded-lg bg-[#5E29FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Create Group
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
