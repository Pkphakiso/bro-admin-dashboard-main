import { useState } from "react";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import PageMeta from "../components/common/PageMeta";

type InsightTab = "summary" | "travel" | "meals" | "people";

const AFRICAN_COUNTRIES = [
  { id: "all", name: "All Countries" },
  { id: "za", name: "South Africa" },
  { id: "ng", name: "Nigeria" },
  { id: "ke", name: "Kenya" },
  { id: "eg", name: "Egypt" },
  { id: "gh", name: "Ghana" },
  { id: "tz", name: "Tanzania" },
  { id: "ug", name: "Uganda" },
];

export default function Insights() {
  const [activeTab, setActiveTab] = useState<InsightTab>("summary");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(AFRICAN_COUNTRIES[0]);
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);
  const [fromDate, setFromDate] = useState("2025-09-02");
  const [toDate, setToDate] = useState("2026-03-02");

  const formatDateDisplay = (from: string, to: string) => {
    const formatDate = (dateStr: string) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-ZA", { year: "numeric", month: "2-digit", day: "2-digit" }).replace(/\//g, "/");
    };
    return `${formatDate(from)} - ${formatDate(to)}`;
  };

  const lineChartOptions: ApexOptions = {
    chart: {
      type: "line",
      height: 280,
      toolbar: { show: false },
      fontFamily: "inherit",
    },
    colors: ["#465fff"],
    stroke: { curve: "smooth", width: 2 },
    dataLabels: { enabled: false },
    xaxis: {
      categories: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    yaxis: {
      min: 4000,
      max: 9000,
      tickAmount: 5,
      title: { text: "Spend (ZAR)", style: { color: "#6b7280", fontSize: "12px" } },
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    grid: {
      borderColor: "#e5e7eb",
      strokeDashArray: 4,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    tooltip: {
      y: { formatter: (val: number) => `ZAR ${val?.toLocaleString()}` },
    },
  };
  const lineSeries = [
    { name: "Spend", data: [7500, 9000, 8000, 6000, 5000, 4500, 4500] },
  ];

  const barChartOptions: ApexOptions = {
    chart: {
      type: "bar",
      height: 280,
      toolbar: { show: false },
      fontFamily: "inherit",
    },
    colors: ["#465fff"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%",
        borderRadius: 4,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: ["Travel", "Meals", "Vouchers"],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    yaxis: {
      min: 0,
      max: 20000,
      tickAmount: 4,
      title: { text: "Spend (ZAR)", style: { color: "#6b7280", fontSize: "12px" } },
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    grid: {
      borderColor: "#e5e7eb",
      strokeDashArray: 4,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    tooltip: {
      y: { formatter: (val: number) => `ZAR ${val?.toLocaleString()}` },
    },
  };
  const barSeries = [{ name: "Spend", data: [22000, 12000, 8000] }];

  return (
    <>
      <PageMeta
        title="Insights | Uber for Business"
        description="View insights and usage metrics for your organization."
      />
      <div className="space-y-6">
        {/* Title and filters */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Insights
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            {/* Date Range Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDateDropdownOpen(!dateDropdownOpen);
                  setCountryDropdownOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#E7E7FF] px-4 py-2 text-sm font-medium text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
              >
                {formatDateDisplay(fromDate, toDate)}
                <svg
                  className={`h-4 w-4 text-gray-500 transition-transform ${dateDropdownOpen ? "rotate-180" : ""}`}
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
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setDateDropdownOpen(false)}
                  />
                  <div className="absolute left-0 top-full z-20 mt-2 w-72 rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                    <div className="space-y-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-gray-700 dark:text-gray-300">
                          From Date
                        </label>
                        <input
                          type="date"
                          value={fromDate}
                          onChange={(e) => setFromDate(e.target.value)}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-gray-700 dark:text-gray-300">
                          To Date
                        </label>
                        <input
                          type="date"
                          value={toDate}
                          onChange={(e) => setToDate(e.target.value)}
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setDateDropdownOpen(false)}
                        className="w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Country Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setCountryDropdownOpen(!countryDropdownOpen);
                  setDateDropdownOpen(false);
                }}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#E7E7FF] px-4 py-2 text-sm font-medium text-gray-900 hover:bg-[#B1B0FF] dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
              >
                {selectedCountry.name}
                <svg
                  className={`h-4 w-4 text-gray-500 transition-transform ${countryDropdownOpen ? "rotate-180" : ""}`}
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
              {countryDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setCountryDropdownOpen(false)}
                  />
                  <div className="absolute left-0 top-full z-20 mt-2 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                    {AFRICAN_COUNTRIES.map((country) => (
                      <button
                        key={country.id}
                        type="button"
                        onClick={() => {
                          setSelectedCountry(country);
                          setCountryDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700 ${
                          selectedCountry.id === country.id
                            ? "bg-gray-100 font-medium text-gray-900 dark:bg-gray-700 dark:text-white"
                            : "text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {country.name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex gap-6" aria-label="Insights tabs">
            {(
              [
                { id: "summary" as const, label: "Summary" },
                { id: "travel" as const, label: "Travel" },
                { id: "meals" as const, label: "Meals" },
                { id: "people" as const, label: "People" },
              ] as const
            ).map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`whitespace-nowrap border-b-2 py-3 text-sm font-medium transition-colors ${
                  activeTab === id
                    ? "border-gray-900 text-gray-900 dark:border-white dark:text-white"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        {activeTab === "summary" && (
          <>
            {/* Key metrics cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Total spend
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      ZAR 22,118
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                      ZAR 5,529 average spend per person
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-full p-1 text-gray-500  hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-300"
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
                </div>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Estimated Number of rides
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      238
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                      ZAR 89 average spend per ride
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-full p-1 text-gray-500  hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-300"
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
                </div>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      Number of orders
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      3
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                      ZAR 335 average order value per person
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-full p-1 text-gray-500  hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-300"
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
                </div>
              </div>
            </div>

            {/* Usage metrics */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Usage metrics
              </h2>
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/50">
                  <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                    Total spend per month
                  </h3>
                  <div className="mt-4">
                    <Chart
                      options={lineChartOptions}
                      series={lineSeries}
                      type="line"
                      height={280}
                    />
                  </div>
                </div>
                <div className="overflow-hidden rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800/50">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-white">
                      Spend per program type
                    </h3>
                    <button
                      type="button"
                      className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      View trends
                    </button>
                  </div>
                  <div className="mt-4">
                    <Chart
                      options={barChartOptions}
                      series={barSeries}
                      type="bar"
                      height={280}
                    />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Travel Tab Content */}
        {activeTab === "travel" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total rides</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">238</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">+12% from last month</p>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total distance</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">1,542 km</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Average 6.5 km per ride</p>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Travel spend</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">ZAR 18,450</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">ZAR 77.52 average per ride</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
              <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Trips</h3>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {[
                  { from: "Sandton City", to: "OR Tambo Airport", date: "Mar 10, 2026", amount: "ZAR 285" },
                  { from: "Rosebank Mall", to: "Johannesburg CBD", date: "Mar 9, 2026", amount: "ZAR 125" },
                  { from: "Pretoria Central", to: "Menlyn Park", date: "Mar 8, 2026", amount: "ZAR 98" },
                  { from: "Fourways Mall", to: "Midrand", date: "Mar 7, 2026", amount: "ZAR 156" },
                ].map((trip, idx) => (
                  <div key={idx} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{trip.from} → {trip.to}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{trip.date}</p>
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{trip.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Meals Tab Content */}
        {activeTab === "meals" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total orders</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">45</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">+8% from last month</p>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Meals spend</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">ZAR 3,668</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">ZAR 81.51 average per order</p>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Top restaurant</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">Nando's</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">12 orders</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
              <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Orders</h3>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {[
                  { restaurant: "Nando's - Sandton", items: "1/4 Chicken, Peri Chips", date: "Mar 10, 2026", amount: "ZAR 145" },
                  { restaurant: "Steers - Rosebank", items: "Wacky Wednesday Burger", date: "Mar 9, 2026", amount: "ZAR 89" },
                  { restaurant: "Ocean Basket - Fourways", items: "Fish & Chips", date: "Mar 8, 2026", amount: "ZAR 165" },
                  { restaurant: "Vida e Caffè - Melrose", items: "Latte, Croissant", date: "Mar 7, 2026", amount: "ZAR 78" },
                ].map((order, idx) => (
                  <div key={idx} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{order.restaurant}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{order.items} • {order.date}</p>
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{order.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* People Tab Content */}
        {activeTab === "people" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active users</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">4</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Out of 5 employees</p>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Top spender</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">Luther M.</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">ZAR 8,450 total spend</p>
              </div>
              <div className="rounded-xl bg-[#E7E7FF] p-5 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg spend per person</p>
                <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">ZAR 5,529</p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Across all programs</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800/50">
              <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-700">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Employee Usage</h3>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {[
                  { name: "Luther Mfetane", email: "luther@company.com", rides: 85, meals: 12, spend: "ZAR 8,450" },
                  { name: "Sarah Johnson", email: "sarah@company.com", rides: 62, meals: 18, spend: "ZAR 6,230" },
                  { name: "Michael Chen", email: "michael@company.com", rides: 54, meals: 8, spend: "ZAR 4,890" },
                  { name: "Thabo Ndlovu", email: "thabo@company.com", rides: 37, meals: 7, spend: "ZAR 2,548" },
                ].map((person, idx) => (
                  <div key={idx} className="flex items-center justify-between px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-sm font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                        {person.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{person.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{person.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{person.spend}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{person.rides} rides • {person.meals} meals</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
