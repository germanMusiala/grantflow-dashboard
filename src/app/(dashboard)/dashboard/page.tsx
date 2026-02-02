import { SummaryCard } from "@/components/ui/SummaryCard";
import { StatusCard } from "@/components/ui/StatusCard"



export default function DashboardPage() {
  return (
    <div className="space-y-6 mt-4">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Overview of your active grant work
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard title="Active Grants" value="8" />
        <SummaryCard title="Upcoming Deadlines" value="3" />
        <SummaryCard title="Clients" value="4" />
      </div>

      {/* Upcoming Deadlines */}
      <div className="rounded-lg border bg-white">
        <div className="border-b p-4 font-medium">
          Upcoming Deadlines (Next 14 Days)
        </div>
        <div className="p-4 text-sm text-gray-500">
          No deadlines yet.
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatusCard label="Discovered" count={2} />
        <StatusCard label="In Progress" count={3} />
        <StatusCard label="Submitted" count={2} />
        <StatusCard label="Awarded" count={1} />
      </div>
    </div>
  );
}
