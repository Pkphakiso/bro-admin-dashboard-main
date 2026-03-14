import { useState } from "react";
import { Link } from "react-router";

type ModalType = "security-center" | "add-admin" | "add-people" | null;

const SUGGESTIONS = [
  {
    id: 1,
    modalKey: "security-center" as const,
    title: "You have pending security actions",
    buttonText: "Go to security center",
    buttonLink: "#",
    icon: (
      <svg
        className="h-8 w-8 text-[#5E29FF]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    id: 2,
    modalKey: "add-admin" as const,
    title: "Onboard a second admin for more security",
    buttonText: "Add an admin",
    buttonLink: "#",
    icon: (
      <svg
        className="h-8 w-8 text-[#5E29FF]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
  },
  {
    id: 3,
    modalKey: "add-people" as const,
    title: "Add more people to your team",
    buttonText: "Add people",
    buttonLink: "/people",
    icon: (
      <svg
        className="h-8 w-8 text-[#5E29FF]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
];

export default function Suggestions() {
  const [openModal, setOpenModal] = useState<ModalType>(null);

  const closeModal = () => setOpenModal(null);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Suggestions
        </h2>
        <Link
          to="#"
          className="text-sm font-medium text-gray-900 hover:text-gray-700 dark:text-white dark:hover:text-gray-300"
        >
          View all
        </Link>
      </div>

      {/* Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SUGGESTIONS.map((suggestion) => (
          <div
            key={suggestion.id}
            className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/50"
          >
            <div className="grid grid-cols-[1fr_auto] gap-4">
              <div className="flex flex-col justify-between gap-3">
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {suggestion.title}
                </p>
                <button
                  type="button"
                  onClick={() => setOpenModal(suggestion.modalKey)}
                  className="inline-flex w-fit items-center rounded-full bg-[#E7E7FF] px-3 py-1.5 text-sm font-medium text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                >
                  {suggestion.buttonText}
                </button>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700">
                {suggestion.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Go to security center modal */}
      {openModal === "security-center" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Security center
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                You have pending security actions that need your attention. Review and complete them to keep your account secure.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  Verify your recovery email
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  Enable two-factor authentication
                </li>
              </ul>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <Link
                  to="/settings"
                  onClick={closeModal}
                  className="flex flex-1 items-center justify-center rounded-lg bg-[#5E29FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF]"
                >
                  Go to security center
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add an admin modal */}
      {openModal === "add-admin" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add an admin
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Onboard a second admin to improve security and share management tasks. Admins can manage people, billing, and organization settings.
              </p>
              <div className="rounded-lg bg-[#F3F3FF] p-4 dark:bg-gray-700/50">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Admin can
                </p>
                <ul className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                  <li>• Invite and manage team members</li>
                  <li>• View reports and billing</li>
                  <li>• Update organization settings</li>
                </ul>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-lg bg-[#5E29FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF]"
                >
                  Invite admin
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add people modal */}
      {openModal === "add-people" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add people
              </h3>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Add more people to your team to use BRO for Business. You can invite employees by email or share an invite link.
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
                <Link
                  to="/people"
                  onClick={closeModal}
                  className="flex flex-1 items-center justify-center rounded-lg bg-[#5E29FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF]"
                >
                  Go to People
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
