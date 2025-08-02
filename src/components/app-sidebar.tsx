"use client"

import { Layers, ShoppingCart, HelpCircle, Package, Upload, Settings, ChevronDown } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const menuItems = [
  {
    title: "Catalog",
    icon: Layers,
    href: "/catalog",
  },
  {
    title: "Sales",
    icon: ShoppingCart,
    href: "/sales",
  },
  {
    title: "Support",
    icon: HelpCircle,
    href: "/support",
  },
  {
    title: "Inventory",
    icon: Package,
    href: "/inventory",
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 h-screen bg-gray-50 border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <button className="w-full flex items-center justify-between px-3 py-2 text-left bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
          <span className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            <span className="font-medium text-gray-900">Ben James</span>
          </span>
          <ChevronDown className="h-4 w-4 text-gray-600" />
        </button>
      </div>

      <div className="flex-1 py-4">
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "bg-blue-100 text-blue-700 border-r-2 border-blue-600"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.title}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-md transition-colors">
            <Upload className="h-4 w-4" />
            Import
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 rounded-md transition-colors">
            <Settings className="h-4 w-4" />
            Settings
          </button>
        </div>
      </div>
    </div>
  )
}