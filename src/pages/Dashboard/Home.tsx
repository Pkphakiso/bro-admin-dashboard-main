import PageMeta from "../../components/common/PageMeta";
import SpendOverview from "../../components/dashboard/SpendOverview";
import PeopleOverview from "../../components/dashboard/PeopleOverview";
import RecentActivity from "../../components/dashboard/RecentActivity";
import Suggestions from "../../components/dashboard/Suggestions";

export default function Home() {
  return (
    <>
      <PageMeta
        title="BRO Admin Dashboard | Home"
        description="BRO Admin Dashboard - Welcome and spend overview"
      />
      <div className="space-y-8">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
            BRO
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Welcome, Persy
          </h1>
        </div>

        <section>
          <SpendOverview />
        </section>

        <section>
          <PeopleOverview />
        </section>

        <section>
          <RecentActivity />
        </section>

        <section>
          <Suggestions />
        </section>
      </div>
    </>
  );
}
