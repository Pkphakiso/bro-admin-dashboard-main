import { useState } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { Link } from "react-router";
import { ChevronDownIcon } from "../../icons";

const TIME_RANGES = [
  "Last 6 Months",
  "Last 3 Months",
  "Last 12 Months",
  "This Year",
];

const SPEND_DATA = {
  months: [
    "September",
    "October",
    "November",
    "December",
    "January",
    "February",
    "March",
  ],
  values: [7400, 9100, 5400, 0, 0, 0, 0],
};

export default function SpendOverview() {
  const [timeRange, setTimeRange] = useState(TIME_RANGES[0]);
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  const options: ApexOptions = {
    colors: ["#8781FF"],
    chart: {
      fontFamily: "inherit",
      type: "bar",
      height: 280,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%",
        borderRadius: 2,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    stroke: {
      show: false,
    },
    xaxis: {
      categories: SPEND_DATA.months,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: {
          colors: "#9CA3AF",
          fontSize: "12px",
        },
      },
    },
    yaxis: {
      min: 0,
      max: 9000,
      tickAmount: 9,
      labels: {
        style: { colors: "#9CA3AF", fontSize: "12px" },
        formatter: (val: number) => val.toString(),
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    grid: {
      borderColor: "#F3F4F6",
      strokeDashArray: 0,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    fill: { opacity: 1 },
    legend: { show: false },
    tooltip: {
      y: {
        formatter: (val: number) => `ZAR ${val?.toLocaleString()}`,
      },
    },
  };

  const series = [
    {
      name: "Spend",
      data: SPEND_DATA.values,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen(!isDropdownOpen)}
            className="inline-flex items-center gap-1 text-base font-semibold text-gray-900 hover:text-gray-700 dark:text-white dark:hover:text-gray-300"
          >
            {timeRange}
            <ChevronDownIcon className="h-4 w-4 text-gray-500" />
          </button>
          {isDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                aria-hidden="true"
                onClick={() => setDropdownOpen(false)}
              />
              <div className="absolute left-0 top-full z-20 mt-1 min-w-[160px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                {TIME_RANGES.map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => {
                      setTimeRange(range);
                      setDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    {range}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        <Link
          to="/"
          className="text-sm font-medium text-gray-900 hover:text-gray-700 dark:text-white dark:hover:text-gray-300"
        >
          View all
        </Link>
      </div>

      {/* Chart card */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800/50">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Total spend
          </span>
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            aria-label="More information"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
        <p className="mb-4 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          ZAR 22,118
        </p>
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-[500px]">
            <Chart
              options={options}
              series={series}
              type="bar"
              height={280}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
