import Button from "@/components/ui/Button"
import {Plus} from "lucide-react"

export default function GrantsPage(){
    return(
    <div className="space-y-6">
       <div className="flex justify-between">
          <div>
               <h1 className="text-xl font-semibold">Grants</h1>
               <p className="text-gray-500 text-sm">Track grant opportunities and submissions</p>
           </div>
          <Button>
            <Plus className="w-4 h-4 text-white"/>
            Add Grants
          </Button>
       </div>
       <div className="border rounded-lg ">
           <div className="flex flex-1 justify-between border-b text-center text-sm text-gray-700 px-4 py-3">
               <span>Title</span>
               <span>Client</span>
               <span>Status</span>
               <span>Deadline</span>
               <span>Actions</span>
           </div>
           <br />
           <div className="text-center text-sm py-4">
               No Grant entries yet
           </div>
       </div>
   </div>
    )  
}