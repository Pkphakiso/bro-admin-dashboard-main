import { Link } from "react-router";

const ACTIVITIES = [
  {
    id: 1,
    name: "Luther Mfetane",
    date: "11/29/2025",
    location: "Johannesburg and Pretoria",
    program: "Travel",
    amount: "-",
  },
  {
    id: 2,
    name: "Luther Mfetane",
    date: "11/25/2025",
    location: "Johannesburg and Pretoria",
    program: "Travel",
    amount: "R30.00",
  },
  {
    id: 3,
    name: "Luther Mfetane",
    date: "11/24/2025",
    location: "Johannesburg and Pretoria",
    program: "Travel",
    amount: "R62.00",
  },
  {
    id: 4,
    name: "Luther Mfetane",
    date: "11/24/2025",
    location: "Johannesburg and Pretoria",
    program: "Travel",
    amount: "R45.00",
  },
  {
    id: 5,
    name: "Luther Mfetane",
    date: "11/23/2025",
    location: "Johannesburg and Pretoria",
    program: "Travel",
    amount: "R97.00",
  },
];

export default function RecentActivity() {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent activity
        </h2>
        <Link
          to="/activity"
          className="text-sm font-medium text-gray-900 hover:text-gray-700 dark:text-white dark:hover:text-gray-300"
        >
          View all
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-400">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-400">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-400">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-400">
                  Program
                </th>
                <th className="px-6 py-3 text-right text-sm font-medium text-gray-600 dark:text-gray-400">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {ACTIVITIES.map((activity) => (
                <tr
                  key={activity.id}
                  className="border-b border-gray-100 last:border-0 dark:border-gray-700"
                >
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900 dark:text-white">
                    {activity.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {activity.date}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {activity.location}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {activity.program}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm text-gray-900 dark:text-white">
                    {activity.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
