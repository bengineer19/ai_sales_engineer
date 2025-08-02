"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ChevronDown, 
  ChevronRight, 
  Edit, 
  FileText, 
  Book, 
  Award,
  Box
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ProductEditModal } from "@/components/product-edit-modal"

interface Product {
  id: string
  name: string
  category: string
  enquiries: number
}

const products: Product[] = [
  { id: "1", name: "H10 shell and tube", category: "H-class", enquiries: 2 },
  { id: "2", name: "H10 shell and tube, high-temp", category: "H-class", enquiries: 0 },
  { id: "3", name: "H40 shell and tube", category: "H-class", enquiries: 6 },
  { id: "4", name: "H40 shell and tube, high-temp", category: "H-class", enquiries: 0 },
  { id: "5", name: "B20 plate heat exchanger", category: "B-class", enquiries: 1 },
  { id: "6", name: "B30 brazed plate", category: "B-class", enquiries: 0 },
  { id: "7", name: "B50 gasketed plate", category: "B-class", enquiries: 3 },
  { id: "8", name: "FG10 sanitary shell and tube", category: "Food grade", enquiries: 0 },
  { id: "9", name: "FG20 CIP compatible", category: "Food grade", enquiries: 2 },
  { id: "10", name: "FG30 sterile design", category: "Food grade", enquiries: 0 },
  { id: "11", name: "AS100 titanium exchanger", category: "Aerospace", enquiries: 4 },
  { id: "12", name: "AS200 lightweight compact", category: "Aerospace", enquiries: 1 },
  { id: "13", name: "AS300 high-altitude rated", category: "Aerospace", enquiries: 0 },
]

const categories = [
  { name: "H-class", expanded: true, products: products.filter(p => p.category === "H-class") },
  { name: "B-class", expanded: false, products: products.filter(p => p.category === "B-class") },
  { name: "Food grade", expanded: false, products: products.filter(p => p.category === "Food grade") },
  { name: "Aerospace", expanded: false, products: products.filter(p => p.category === "Aerospace") },
]

export default function CatalogPage() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["H-class"])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const toggleCategory = (categoryName: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryName) 
        ? prev.filter(c => c !== categoryName)
        : [...prev, categoryName]
    )
  }

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  return (
    <div className="flex-1 p-6 bg-white min-h-screen">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <span>HRS Systems</span>
            <ChevronRight className="h-4 w-4" />
            <span>Heat Exchangers</span>
          </nav>
          <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors">
            + Add
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category.name} className="border border-gray-200 rounded-lg bg-white shadow-sm">
            <div 
              className="flex items-center p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleCategory(category.name)}
            >
              {expandedCategories.includes(category.name) ? (
                <ChevronDown className="h-4 w-4 mr-2 text-gray-600" />
              ) : (
                <ChevronRight className="h-4 w-4 mr-2 text-gray-600" />
              )}
              <span className="font-semibold text-gray-900">{category.name}</span>
            </div>
            
            {expandedCategories.includes(category.name) && (
              <div className="border-t border-gray-200">
                {category.products.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center space-x-3">
                      <Box className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">{product.name}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button 
                        className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                        onClick={() => handleEditProduct(product)}
                      >
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </button>
                      
                      <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-md transition-colors">
                        <Award className="h-4 w-4 mr-1" />
                        Certs
                      </button>
                      
                      <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-md transition-colors">
                        <Book className="h-4 w-4 mr-1" />
                        Brochures
                      </button>
                      
                      <button className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-md transition-colors">
                        <FileText className="h-4 w-4 mr-1" />
                        Datasheet
                      </button>
                      
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        product.enquiries > 0 ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-600"
                      }`}>
                        {product.enquiries} enquiries
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <ProductEditModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}