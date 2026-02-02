
import  Button  from "@/components/ui/Button"
import {Plus}  from "lucide-react"



export default function ClientsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Clients</h1>
          <p className="text-sm text-gray-500">
            Manage your grant clients
          </p>
        </div>

        <Button variant={"primary"}>
          <Plus className="w:4 h-4"/>
          Add Client
        </Button>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="grid grid-cols-4  px-4 py-3 text-sm font-medium text-gray-600">
          <span>Name</span>
          <span>Email</span>
          <span>Active Grants</span>
          <span>Actions</span>
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <div className="p-4 text-sm text-gray-500">
          No clients yet.
        </div>
      </div>
    </div>
  );
}
