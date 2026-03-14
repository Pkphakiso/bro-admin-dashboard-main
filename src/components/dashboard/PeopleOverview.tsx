import { useState } from "react";
import { Link } from "react-router";

const STATS = {
  total: 5,
  linked: 3,
  firstTrip: 2,
  active: 0,
};

const UNACTIVATED_COUNT: number = 2;

export default function PeopleOverview() {
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [reminderSent, setReminderSent] = useState(false);

  const linkedPct = (STATS.linked / STATS.total) * 100;
  const firstTripPct = (STATS.firstTrip / STATS.total) * 100;
  const activePct = (STATS.active / STATS.total) * 100;

  const handleConfirmResend = () => {
    setReminderSent(true);
    setReminderModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          People
        </h2>
        <Link
          to="/people"
          className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          View all
        </Link>
      </div>

      {/* Reminder banner */}
      <div className="flex flex-col gap-4 rounded-xl bg-[#F3F3FF] p-4 dark:bg-[#2a2a4a] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E0E0FF] dark:bg-[#4a4a6a]">
            <svg
              className="h-5 w-5 text-[#6366F1]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </span>
          <p className="text-sm text-gray-700 dark:text-gray-200">
            <span className="font-semibold">2 employees (33% of total)</span>{" "}
            have not activated their accounts. Send them a reminder.{" "}
            <button
              type="button"
              className="ml-1 inline-flex items-center rounded-full text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              aria-label="More information"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setReminderModalOpen(true)}
          className="shrink-0 rounded-full bg-[#6B50FF] px-4 py-2 text-sm font-medium text-white hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
        >
          Resend Reminder
        </button>
      </div>

      {/* Resend Reminder Confirmation Modal */}
      {reminderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setReminderModalOpen(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Send reminder
              </h3>
              <button
                type="button"
                onClick={() => setReminderModalOpen(false)}
                className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Send an activation reminder email to{" "}
              <span className="font-semibold text-gray-900 dark:text-white">
                {UNACTIVATED_COUNT} employee{UNACTIVATED_COUNT !== 1 ? "s" : ""}
              </span>{" "}
              who have not yet activated their accounts?
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setReminderModalOpen(false)}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmResend}
                className="flex-1 rounded-lg bg-[#5E29FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF] dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
              >
                Send reminder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reminder sent toast (optional feedback) */}
      {reminderSent && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 shadow-lg dark:border-green-800 dark:bg-green-900/30"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-800 dark:text-green-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <p className="text-sm font-medium text-green-800 dark:text-green-200">
            Reminder sent to {UNACTIVATED_COUNT} employee{UNACTIVATED_COUNT !== 1 ? "s" : ""}.
          </p>
          <button
            type="button"
            onClick={() => setReminderSent(false)}
            className="ml-2 rounded p-1 text-green-600 hover:bg-green-100 dark:text-green-400 dark:hover:bg-green-800/50"
            aria-label="Dismiss"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Stats card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white px-6 py-5 shadow-sm dark:border-gray-700 dark:bg-gray-800/50">
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Left: Total employees and bar */}
          <div className="flex flex-col justify-between">
            <div className="mb-6">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total employees invited
              </p>
              <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                {STATS.total}
              </p>
            </div>
            {/* Stacked bar */}
            <div className="flex h-4 w-full overflow-hidden rounded">
              <div
                className="bg-[#4A90D9] transition-all"
                style={{ width: `${linkedPct}%` }}
              />
              <div
                className="bg-[#F5A623] transition-all"
                style={{ width: `${firstTripPct}%` }}
              />
              <div
                className="bg-[#E74C3C] transition-all"
                style={{ width: `${activePct}%` }}
              />
            </div>
          </div>

          {/* Right: Legend */}
          <div className="flex flex-col justify-center gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 shrink-0 rounded bg-[#4A90D9]" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Linked
                </span>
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
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {STATS.linked}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 shrink-0 rounded bg-[#F5A623]" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  First trip
                </span>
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
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {STATS.firstTrip}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 shrink-0 rounded bg-[#E74C3C]" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Active
                </span>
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
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {STATS.active}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
