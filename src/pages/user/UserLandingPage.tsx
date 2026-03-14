import { useState } from "react";
import { Link } from "react-router";
import PageMeta from "../../components/common/PageMeta";

const SUGGESTIONS = [
  {
    id: 1,
    name: "Ride",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 64 64" fill="none">
        <rect x="8" y="28" width="48" height="20" rx="4" fill="#E8E8E8" />
        <rect x="12" y="32" width="12" height="8" rx="2" fill="#1A1A1A" />
        <rect x="40" y="32" width="12" height="8" rx="2" fill="#1A1A1A" />
        <circle cx="18" cy="48" r="6" fill="#1A1A1A" />
        <circle cx="46" cy="48" r="6" fill="#1A1A1A" />
      </svg>
    ),
  },
  {
    id: 2,
    name: "Reserve",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 64 64" fill="none">
        <rect x="8" y="28" width="48" height="20" rx="4" fill="#E8E8E8" />
        <rect x="12" y="32" width="12" height="8" rx="2" fill="#1A1A1A" />
        <rect x="40" y="32" width="12" height="8" rx="2" fill="#1A1A1A" />
        <circle cx="18" cy="48" r="6" fill="#1A1A1A" />
        <circle cx="46" cy="48" r="6" fill="#1A1A1A" />
        <rect x="44" y="12" width="12" height="16" rx="2" fill="#FF6B35" />
        <rect x="46" y="14" width="8" height="2" fill="white" />
        <rect x="46" y="18" width="8" height="2" fill="white" />
      </svg>
    ),
  },
  {
    id: 3,
    name: "Courier",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 64 64" fill="none">
        <rect x="20" y="16" width="32" height="24" rx="2" fill="#4A90D9" />
        <rect x="24" y="20" width="24" height="16" rx="1" fill="white" />
        <path d="M8 40h48v8H8z" fill="#E8E8E8" />
        <circle cx="18" cy="52" r="5" fill="#1A1A1A" />
        <circle cx="46" cy="52" r="5" fill="#1A1A1A" />
      </svg>
    ),
  },
  {
    id: 4,
    name: "Moto",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 64 64" fill="none">
        <ellipse cx="16" cy="44" rx="10" ry="10" fill="#1A1A1A" />
        <ellipse cx="48" cy="44" rx="10" ry="10" fill="#1A1A1A" />
        <path d="M16 34h32l-4-12H24l-8 12z" fill="#E8E8E8" />
        <rect x="28" y="20" width="8" height="6" fill="#1A1A1A" />
      </svg>
    ),
  },
  {
    id: 5,
    name: "Food",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="36" r="20" fill="#8BC34A" />
        <ellipse cx="32" cy="32" rx="16" ry="8" fill="#FF5722" />
        <ellipse cx="32" cy="28" rx="14" ry="6" fill="#FFC107" />
        <rect x="16" y="40" width="32" height="8" rx="4" fill="#8D6E63" />
      </svg>
    ),
  },
  {
    id: 6,
    name: "Grocery",
    icon: (
      <svg className="h-10 w-10" viewBox="0 0 64 64" fill="none">
        <rect x="12" y="20" width="40" height="32" rx="4" fill="#F44336" />
        <rect x="16" y="24" width="32" height="24" rx="2" fill="white" />
        <circle cx="24" cy="36" r="6" fill="#4CAF50" />
        <circle cx="36" cy="32" r="4" fill="#FF9800" />
        <circle cx="40" cy="40" r="5" fill="#8BC34A" />
        <path d="M28 16h8v4h-8z" fill="#F44336" />
      </svg>
    ),
  },
];

type PickupOption = "now" | "later";

export default function UserLandingPage() {
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [pickupDropdownOpen, setPickupDropdownOpen] = useState(false);
  const [pickupOption, setPickupOption] = useState<PickupOption>("now");
  const [priceModalOpen, setPriceModalOpen] = useState(false);

  // Dummy price for modal (in a real app this would come from an API)
  const estimatedPrice = "ZAR 145.00";

  return (
    <>
      <PageMeta
        title="Uber | Request a ride"
        description="Request a ride with Uber"
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-6">
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src="/images/logo/Bro_logo_3.svg"
              alt="BRO"
              className="h-8 w-auto dark:brightness-0 dark:invert"
            />
          </Link>
            <nav className="hidden items-center gap-4 md:flex">
              {["Ride", "Earn", "Uber Eats"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-medium text-gray-500 hover:text-gray-300"
                >
                  {item}
                </a>
              ))}
              <Link
                to="/dashboard"
                className="text-sm font-medium text-gray-500 hover:text-gray-300"
              >
                Business
              </Link>
              <button className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-300">
                About
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-300">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              EN
            </button>
            <a href="#" className="text-sm font-medium text-gray-500 hover:text-gray-300">
              Help
            </a>
            <button className="flex items-center gap-2 rounded-full bg-[#5E29FF] px-4 py-2 text-sm font-medium text-white hover:bg-[#6B50FF]">
              Persy
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Header */}
      <div className="border-b border-gray-200 bg-[#E7E7FF]">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-gray-900">Welcome back, Persy</span>
            <span className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              You have no upcoming trips
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Activity
            </a>
            <a href="#" className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Promotions
            </a>
            <a href="#" className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Account
            </a>
            <button className="rounded-full border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-50">
              <span className="flex items-center gap-1.5">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
                Uber One
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Location */}
        <div className="mb-6 flex items-center gap-2">
          <svg className="h-5 w-5 text-[#5500FF]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="text-sm font-medium text-gray-900">Johannesburg and Pretoria, ZA</span>
          <a href="#" className="text-sm font-medium text-gray-900 underline hover:no-underline">
            Change city
          </a>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: Request a ride */}
          <div>
            <h1 className="mb-6 text-4xl font-bold text-gray-900">Request a ride</h1>

            <div className="relative mb-6">
              <button
                type="button"
                onClick={() => setPickupDropdownOpen(!pickupDropdownOpen)}
                className="inline-flex items-center gap-2 rounded-full bg-[#E7E7FF] px-4 py-3 text-sm font-medium text-gray-900 hover:bg-[#D6D6FF]"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z" />
                </svg>
                {pickupOption === "now" ? "Pickup now" : "Schedule later"}
                <svg
                  className={`h-4 w-4 transition-transform ${pickupDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {pickupDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    aria-hidden="true"
                    onClick={() => setPickupDropdownOpen(false)}
                  />
                  <div className="absolute left-0 top-full z-20 mt-2 min-w-[180px] rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setPickupOption("now");
                        setPickupDropdownOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm ${
                        pickupOption === "now"
                          ? "bg-[#E7E7FF] font-medium text-gray-900"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z" />
                      </svg>
                      Pickup now
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPickupOption("later");
                        setPickupDropdownOpen(false);
                      }}
                      className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm ${
                        pickupOption === "later"
                          ? "bg-[#E7E7FF] font-medium text-gray-900"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Schedule later
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="relative mb-6">
              {/* Vertical line connecting the dots */}
              <div className="absolute left-[32px] top-[38px] h-[76px] w-0.5 bg-gray-300" />
              
              {/* Enter location container */}
              <div className="rounded-2xl border border-gray-200 bg-[#E7E7FF] px-5 py-5">
                <div className="flex items-center">
                  <div className="mr-4 flex h-6 w-6 items-center justify-center">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#5500FF]" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter location"
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    className="flex-1 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none"
                  />
                  <button className="ml-4 rounded-full hover:bg-gray-200">
                    <svg className="h-5 w-5 rotate-[45deg] text-[#5500FF]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              {/* Enter destination container */}
              <div className="mt-5 rounded-2xl border border-gray-200 bg-[#E7E7FF] px-5 py-5">
                <div className="flex items-center">
                  <div className="mr-4 flex h-6 w-6 items-center justify-center">
                    <div className="h-2.5 w-2.5 bg-[#5500FF]" />
                  </div>
                  <input
                    type="text"
                    placeholder="Enter destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="flex-1 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPriceModalOpen(true)}
              className="rounded-lg bg-[#5500FF] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#6B50FF]"
            >
              See prices
            </button>
          </div>

          {/* Right: Suggestions */}
          <div>
            <h2 className="mb-6 text-center text-xl font-bold text-gray-900">Suggestions</h2>
            <div className="grid grid-cols-3 gap-3">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item.id}
                  className="flex flex-col items-center rounded-2xl border bg-[#E7E7FF] px-4 py-3 hover:border-gray-300 hover:shadow-sm"
                >
                  <div className="mb-2 h-14 w-14 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-sm font-medium text-gray-900">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Your account and activity */}
        <section className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Your account and activity</h2>
              <p className="mt-1 text-sm text-gray-500">Recent trips and saved places</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Most recent */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="text-sm font-semibold text-gray-900">Most recent</h3>
              </div>
              <div className="relative h-40 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="rounded-full bg-white/90 p-4 shadow-sm">
                    <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-4">
                  <p className="text-sm font-medium text-white drop-shadow-sm">Sandton City → O.R. Tambo</p>
                  <p className="text-xs text-white/90">Mar 8 · 2:15 PM</p>
                </div>
              </div>
              <div className="px-5 py-3">
                <button
                  type="button"
                  className="w-full rounded-xl bg-[#E7E7FF] py-2.5 text-sm font-medium text-gray-900 hover:bg-[#D6D6FF]"
                >
                  See details
                </button>
              </div>
            </div>

            {/* Past trips */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="text-sm font-semibold text-gray-900">Past trips</h3>
              </div>
              <div className="divide-y divide-gray-100 p-4">
                {[
                  { from: "Live Easy Rivonia", when: "Mar 1 · 9:38 PM", price: "ZAR 89" },
                  { from: "Melrose Arch", when: "Feb 28 · 6:12 PM", price: "ZAR 124" },
                  { from: "Rosebank Mall", when: "Feb 27 · 11:20 AM", price: "ZAR 67" },
                ].map((trip, i) => (
                  <div key={i} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7E7FF]">
                      <svg className="h-5 w-5 text-[#5500FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-900">{trip.from}</p>
                      <p className="text-xs text-gray-500">{trip.when}</p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-gray-900">{trip.price}</span>
                    <button
                      type="button"
                      className="shrink-0 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                      aria-label="See details"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="text-sm font-semibold text-gray-900">Services</h3>
              </div>
              <div className="space-y-2 p-4">
                {[
                  { name: "Ride", icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" },
                  { name: "Courier", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
                  { name: "Reserve", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
                ].map((service) => (
                  <button
                    key={service.name}
                    type="button"
                    className="flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-left transition-colors hover:border-[#5500FF]/30 hover:bg-[#E7E7FF]/50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                      <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                      </svg>
                    </div>
                    <span className="flex-1 text-sm font-medium text-gray-900">{service.name}</span>
                    <svg className="h-5 w-5 shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Price modal */}
      {priceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setPriceModalOpen(false)}
          />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Trip estimate</h3>
              <button
                type="button"
                onClick={() => setPriceModalOpen(false)}
                className="rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E7E7FF]">
                  <div className="h-2.5 w-2.5 rounded-full bg-[#5500FF]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">From</p>
                  <p className="mt-0.5 text-sm font-medium text-gray-900">
                    {pickupLocation.trim() || "Enter location"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                  <div className="h-2.5 w-2.5 bg-[#5500FF]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">To</p>
                  <p className="mt-0.5 text-sm font-medium text-gray-900">
                    {destination.trim() || "Enter destination"}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Estimated price</span>
                  <span className="text-2xl font-bold text-gray-900">{estimatedPrice}</span>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Price may vary based on traffic and route.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPriceModalOpen(false)}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => setPriceModalOpen(false)}
                  className="flex-1 rounded-lg bg-[#5500FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6B50FF]"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
