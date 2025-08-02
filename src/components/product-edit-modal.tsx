"use client"

import { useState } from "react"
import { 
  FileText, 
  Book, 
  Award, 
  Mail,
  ShoppingCart,
  Package,
  Download,
  ExternalLink,
  Upload,
  Eye
} from "lucide-react"
import { PDFViewerModal } from "./pdf-viewer-modal"

interface Product {
  id: string
  name: string
  category: string
  enquiries: number
  dimensions?: string
  material?: string
  maxTemp?: string
  maxPressure?: string
}

interface ProductEditModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

const mockDocuments = {
  brochures: [
    { id: "1", name: "Product Overview Brochure", date: "2024-01-15" },
    { id: "2", name: "Technical Specifications", date: "2024-01-10" },
  ],
  datasheets: [
    { id: "3", name: "H40 Technical Datasheet", date: "2024-01-12" },
  ],
  certificates: [
    { id: "4", name: "ASME Certification", standard: "ASME VIII Div 1", date: "2024-01-20" },
    { id: "5", name: "CE Marking Certificate", standard: "PED 2014/68/EU", date: "2024-01-18" },
    { id: "6", name: "ISO 9001 Quality Certificate", standard: "ISO 9001:2015", date: "2024-01-15" },
  ]
}

const mockEnquiries = [
  { id: "1", customer: "Greg Hartlett", company: "Pharmaceutical RFQ", subject: "HC40 for pharma line", date: "3h" },
  { id: "2", customer: "Tim Evans", company: "Heat Exchanger quote", subject: "170°C inflow temp requirements", date: "5h" },
]

const mockOrders = [
  { id: "1", customer: "ACME Pharma", status: "In Production", quantity: "2 units", value: "$45,000", date: "2024-01-20", deliveryDate: "2024-03-15" },
  { id: "2", customer: "ChemTech Solutions", status: "Queued", quantity: "1 unit", value: "$28,500", date: "2024-01-25", deliveryDate: "2024-04-10" },
  { id: "3", customer: "Global Foods", status: "Shipped", quantity: "1 unit", value: "$22,500", date: "2023-12-15", deliveryDate: "2024-01-30" },
]

export function ProductEditModal({ product, isOpen, onClose }: ProductEditModalProps) {
  const [pdfViewerOpen, setPdfViewerOpen] = useState(false)
  const [pdfTitle, setPdfTitle] = useState("")
  
  if (!product || !isOpen) return null

  const handleViewPDF = (title: string) => {
    setPdfTitle(title)
    setPdfViewerOpen(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-xl max-w-4xl max-h-[90vh] w-full mx-4 overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <h2 className="text-xl font-semibold text-gray-900">{product.name}</h2>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border">
                {product.category}
              </span>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* Documents Section */}
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-6">
              {/* Brochures */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Book className="h-5 w-5 text-green-600" />
                  Brochures
                </h3>
                <div className="space-y-2">
                  {mockDocuments.brochures.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{doc.name}</div>
                        <div className="text-xs text-gray-500">{doc.date}</div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          className="p-1 text-gray-600 hover:text-gray-800"
                          onClick={() => handleViewPDF(doc.name)}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1 text-gray-600 hover:text-gray-800">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="w-full text-sm text-blue-600 hover:text-blue-800 py-1 flex items-center justify-center gap-1">
                    <Upload className="h-4 w-4" />
                    Upload
                  </button>
                </div>
              </div>

              {/* Datasheets */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Datasheets
                </h3>
                <div className="space-y-2">
                  {mockDocuments.datasheets.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{doc.name}</div>
                        <div className="text-xs text-gray-500">{doc.date}</div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          className="p-1 text-gray-600 hover:text-gray-800"
                          onClick={() => handleViewPDF(doc.name)}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1 text-gray-600 hover:text-gray-800">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="w-full text-sm text-blue-600 hover:text-blue-800 py-1 flex items-center justify-center gap-1">
                    <Upload className="h-4 w-4" />
                    Upload
                  </button>
                </div>
              </div>

              {/* Certificates */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Award className="h-5 w-5 text-purple-600" />
                  Certificates
                </h3>
                <div className="space-y-2">
                  {mockDocuments.certificates.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{doc.name}</div>
                        <div className="text-xs text-gray-600">{doc.standard}</div>
                        <div className="text-xs text-gray-500">{doc.date}</div>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          className="p-1 text-gray-600 hover:text-gray-800"
                          onClick={() => handleViewPDF(doc.name)}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-1 text-gray-600 hover:text-gray-800">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="w-full text-sm text-blue-600 hover:text-blue-800 py-1 flex items-center justify-center gap-1">
                    <Upload className="h-4 w-4" />
                    Upload
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Active Enquiries Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-600" />
              Active Enquiries ({mockEnquiries.length})
            </h3>
            <div className="space-y-3">
              {mockEnquiries.map((enquiry) => (
                <div key={enquiry.id} className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-700">
                        {enquiry.customer.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{enquiry.customer}</div>
                        <div className="text-sm text-gray-600">{enquiry.company}</div>
                        <div className="text-sm text-gray-700 font-medium">{enquiry.subject}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">{enquiry.date}</span>
                    <button className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-700 bg-blue-100 hover:bg-blue-200 rounded-md transition-colors">
                      <ExternalLink className="h-4 w-4" />
                      Open
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Orders Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-green-600" />
              Active Orders ({mockOrders.length})
            </h3>
            <div className="space-y-3">
              {mockOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <Package className="h-6 w-6 text-gray-600" />
                      <div>
                        <div className="font-medium text-gray-900">{order.customer}</div>
                        <div className="text-sm text-gray-600">{order.quantity} • {order.value}</div>
                        <div className="text-sm text-gray-500">Order Date: {order.date} • Delivery: {order.deliveryDate}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      order.status === "In Production" ? "bg-yellow-100 text-yellow-800" :
                      order.status === "Queued" ? "bg-gray-100 text-gray-800" :
                      order.status === "Shipped" ? "bg-green-100 text-green-800" :
                      "bg-blue-100 text-blue-800"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      
      <PDFViewerModal
        isOpen={pdfViewerOpen}
        onClose={() => setPdfViewerOpen(false)}
        pdfUrl="/brochure.pdf"
        title={pdfTitle}
      />
    </div>
  )
}