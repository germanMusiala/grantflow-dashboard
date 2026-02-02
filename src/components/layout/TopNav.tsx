"use client"
import {Menu, LogOut} from "lucide-react"


type TopNavProps = {
  onMenuClick: () => void
}

export default function TopNav({onMenuClick}: TopNavProps) {

  const handleLogout = () => {
    console.log("Logout");
  }
  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-300 bg-white px-4">

      <div className="md:hidden flex gap-3 ">
          <button
           onClick={onMenuClick}
          >
            <Menu className="w-4 h-4 text-gray-500"/>
          </button>
          <span>GRANTFLOW</span>
      </div>

      <div className="hidden md:flex flex-1 justify-between items-center text-sm">
        <span>GRANTFLOW</span>
        
        <button
          onClick={handleLogout} className=""
        >
          <LogOut className="w-4 h-4 text-gray-500"/>
        </button>
      </div>
    </header>
  );
}
