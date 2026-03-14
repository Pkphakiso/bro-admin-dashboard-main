import { useState } from "react";
import PageMeta from "../components/common/PageMeta";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../components/ui/table";

type TabId = "ad-hoc" | "scheduled";

interface Report {
  id: number;
  dateCreated: string;
  timeCreated: string;
  dateRangeStart: string;
  dateRangeEnd: string;
  filters: string;
  columns: string;
  status: "ready" | "processing" | "failed";
}

interface ScheduledReport {
  id: number;
  name: string;
  frequency: string;
  recipients: string;
  lastRun: string;
  nextRun: string;
  status: "active" | "paused";
}

const INITIAL_REPORTS: Report[] = [
  {
    id: 1,
    dateCreated: "Oct 19, 2025",
    timeCreated: "12:30 AM",
    dateRangeStart: "Oct 10, 2025",
    dateRangeEnd: "Oct 19, 2025",
    filters: "None",
    columns: "Default",
    status: "ready",
  },
  {
    id: 2,
    dateCreated: "Oct 15, 2025",
    timeCreated: "3:45 PM",
    dateRangeStart: "Sep 1, 2025",
    dateRangeEnd: "Sep 30, 2025",
    filters: "Department: Sales",
    columns: "Custom (8)",
    status: "ready",
  },
  {
    id: 3,
    dateCreated: "Oct 10, 2025",
    timeCreated: "9:15 AM",
    dateRangeStart: "Aug 1, 2025",
    dateRangeEnd: "Aug 31, 2025",
    filters: "None",
    columns: "Default",
    status: "ready",
  },
];

const SCHEDULED_REPORTS: ScheduledReport[] = [
  {
    id: 1,
    name: "Monthly Expense Summary",
    frequency: "Monthly",
    recipients: "finance@brocabs.co.za",
    lastRun: "Mar 1, 2026",
    nextRun: "Apr 1, 2026",
    status: "active",
  },
  {
    id: 2,
    name: "Weekly Trip Report",
    frequency: "Weekly",
    recipients: "admin@brocabs.co.za, manager@brocabs.co.za",
    lastRun: "Mar 8, 2026",
    nextRun: "Mar 15, 2026",
    status: "active",
  },
  {
    id: 3,
    name: "Quarterly Analytics",
    frequency: "Quarterly",
    recipients: "ceo@brocabs.co.za",
    lastRun: "Jan 1, 2026",
    nextRun: "Apr 1, 2026",
    status: "paused",
  },
];

const REPORT_TYPES = ["Trip Report", "Expense Report", "Activity Report", "Payment Report"];
const COLUMN_OPTIONS = ["Default", "All Columns", "Custom"];
const FILTER_OPTIONS = ["None", "Department", "Employee", "Date Range Only"];

export default function Reports() {
  const [activeTab, setActiveTab] = useState<TabId>("ad-hoc");
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);
  const [scheduledReports] = useState<ScheduledReport[]>(SCHEDULED_REPORTS);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [newReport, setNewReport] = useState({
    reportType: REPORT_TYPES[0],
    startDate: "",
    endDate: "",
    filters: FILTER_OPTIONS[0],
    columns: COLUMN_OPTIONS[0],
  });

  const handleCreateReport = () => {
    if (newReport.startDate && newReport.endDate) {
      const now = new Date();
      const formatDate = (date: Date) =>
        date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      const formatTime = (date: Date) =>
        date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

      const report: Report = {
        id: Date.now(),
        dateCreated: formatDate(now),
        timeCreated: formatTime(now),
        dateRangeStart: formatDate(new Date(newReport.startDate)),
        dateRangeEnd: formatDate(new Date(newReport.endDate)),
        filters: newReport.filters,
        columns: newReport.columns,
        status: "processing",
      };

      setReports([report, ...reports]);
      setNewReport({
        reportType: REPORT_TYPES[0],
        startDate: "",
        endDate: "",
        filters: FILTER_OPTIONS[0],
        columns: COLUMN_OPTIONS[0],
      });
      setModalOpen(false);

      // Simulate report generation completion
      setTimeout(() => {
        setReports((prev) =>
          prev.map((r) => (r.id === report.id ? { ...r, status: "ready" } : r))
        );
      }, 2000);
    }
  };

  return (
    <>
      <PageMeta
        title="Reports | Uber for Business"
        description="Review your organization's data for expensing, tax reporting, payment reconciliation, and more."
      />
      <div className="space-y-6">
        {/* Header: title, description, and Create report button */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
              Reports
            </h1>
            <p className="max-w-2xl text-sm text-gray-600 dark:text-gray-400">
              Reports let you review your organization&apos;s data for things like
              expensing, tax reporting, payment reconciliation, and more. You can
              create, manage and download your reports here.{" "}
              <a
                href="#learn-more"
                className="font-medium text-[#5E29FF] hover:text-[#6B50FF] dark:text-blue-400 dark:hover:text-blue-300"
              >
                Learn more
              </a>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="shrink-0 rounded-lg bg-[#6B50FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#8781FF] dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
          >
            Create report
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex gap-6" aria-label="Tabs">
            <button
              type="button"
              onClick={() => setActiveTab("ad-hoc")}
              className={`whitespace-nowrap border-b-2 py-3 text-sm font-medium transition-colors ${
                activeTab === "ad-hoc"
                  ? "border-gray-900 text-gray-900 dark:border-white dark:text-white"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              Ad hoc reports
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("scheduled")}
              className={`whitespace-nowrap border-b-2 py-3 text-sm font-medium transition-colors ${
                activeTab === "scheduled"
                  ? "border-gray-900 text-gray-900 dark:border-white dark:text-white"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              Scheduled report settings
            </button>
          </nav>
        </div>

        {/* Table (Ad hoc reports) */}
        {activeTab === "ad-hoc" && (
          <div className="overflow-hidden border-y border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
            <div className="overflow-x-auto">
              <Table className="min-w-full">
                <TableHeader>
                  <TableRow className="border-b border-gray-200 bg-gray-50/80 dark:border-gray-700 dark:bg-gray-800/80">
                    <TableCell
                      isHeader
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                    >
                      Date created
                    </TableCell>
                    <TableCell
                      isHeader
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                    >
                      Date range
                    </TableCell>
                    <TableCell
                      isHeader
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                    >
                      Other filters
                    </TableCell>
                    <TableCell
                      isHeader
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                    >
                      Selected columns
                    </TableCell>
                    <TableCell
                      isHeader
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                    >
                      Status
                    </TableCell>
                    <TableCell
                      isHeader
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                    >
                      Action
                    </TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow
                      key={report.id}
                      className="border-b border-gray-100 transition-colors hover:bg-gray-50/50 dark:border-gray-700 dark:hover:bg-gray-800/50"
                    >
                      <TableCell className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                        <span className="block">{report.dateCreated}</span>
                        <span className="block text-xs text-gray-500 dark:text-gray-400">
                          {report.timeCreated}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                        {report.dateRangeStart} - {report.dateRangeEnd}
                      </TableCell>
                      <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                        {report.filters}
                      </TableCell>
                      <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                        {report.columns}
                      </TableCell>
                      <TableCell className="px-4 py-3">
                        {report.status === "ready" && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            <svg
                              className="h-4 w-4 shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            Ready
                          </span>
                        )}
                        {report.status === "processing" && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 px-3 py-1 text-sm font-medium text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                            <svg
                              className="h-4 w-4 shrink-0 animate-spin"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            Processing
                          </span>
                        )}
                        {report.status === "failed" && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
                            <svg
                              className="h-4 w-4 shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                            Failed
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="px-4 py-3">
                        {report.status === "ready" ? (
                          <button
                            type="button"
                            className="inline-flex items-center gap-2 rounded-full bg-[#E7E7FF] px-4 py-1.5 text-sm font-medium text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                          >
                            <svg
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                              />
                            </svg>
                            Download
                          </button>
                        ) : report.status === "processing" ? (
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            Generating...
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="text-sm font-medium text-red-600 hover:underline dark:text-red-400"
                          >
                            Retry
                          </button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}

        {/* Scheduled report settings */}
        {activeTab === "scheduled" && (
          <div className="space-y-6">
            {/* Info banner */}
            <div className="flex items-start gap-3 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
              <svg
                className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-sm text-blue-800 dark:text-blue-300">
                Scheduled reports are automatically generated and sent to specified recipients
                on a recurring basis. Configure your schedules below.
              </p>
            </div>

            {/* Scheduled reports table */}
            <div className="overflow-hidden border-y border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
              <div className="overflow-x-auto">
                <Table className="min-w-full">
                  <TableHeader>
                    <TableRow className="border-b border-gray-200 bg-gray-50/80 dark:border-gray-700 dark:bg-gray-800/80">
                      <TableCell
                        isHeader
                        className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                      >
                        Report Name
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                      >
                        Frequency
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                      >
                        Recipients
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                      >
                        Last Run
                      </TableCell>
                      <TableCell
                        isHeader
                        className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400"
                      >
                        Next Run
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
                    {scheduledReports.map((report) => (
                      <TableRow
                        key={report.id}
                        className="border-b border-gray-100 transition-colors hover:bg-gray-50/50 dark:border-gray-700 dark:hover:bg-gray-800/50"
                      >
                        <TableCell className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                          {report.name}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                          <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                            {report.frequency}
                          </span>
                        </TableCell>
                        <TableCell className="max-w-[200px] px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                          <span className="block truncate" title={report.recipients}>
                            {report.recipients}
                          </span>
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                          {report.lastRun}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                          {report.nextRun}
                        </TableCell>
                        <TableCell className="px-4 py-3">
                          {report.status === "active" ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                              Paused
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="px-4 py-3">
                          <div className="flex items-center gap-2">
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
                            <button
                              type="button"
                              className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                              aria-label="Delete"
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
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Settings section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                Default Settings
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800/50">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Default Format
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                    CSV
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800/50">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Time Zone
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                    Africa/Johannesburg (SAST)
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800/50">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Email Notifications
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                    Enabled
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Create Report Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setModalOpen(false)}
            />
            <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Create Report
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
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
                    Report Type
                  </label>
                  <select
                    value={newReport.reportType}
                    onChange={(e) => setNewReport({ ...newReport, reportType: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  >
                    {REPORT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={newReport.startDate}
                      onChange={(e) => setNewReport({ ...newReport, startDate: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={newReport.endDate}
                      onChange={(e) => setNewReport({ ...newReport, endDate: e.target.value })}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Filters
                  </label>
                  <select
                    value={newReport.filters}
                    onChange={(e) => setNewReport({ ...newReport, filters: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  >
                    {FILTER_OPTIONS.map((filter) => (
                      <option key={filter} value={filter}>
                        {filter}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Columns
                  </label>
                  <select
                    value={newReport.columns}
                    onChange={(e) => setNewReport({ ...newReport, columns: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  >
                    {COLUMN_OPTIONS.map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleCreateReport}
                    disabled={!newReport.startDate || !newReport.endDate}
                    className="flex-1 rounded-lg bg-[#6B50FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#8781FF] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Create Report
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
