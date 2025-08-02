"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Mail, 
  Send, 
  Paperclip, 
  Smile, 
  Link,
  Trash2,
  MoreHorizontal,
  X
} from "lucide-react"

interface Email {
  id: string
  sender: string
  senderEmail: string
  subject: string
  preview: string
  time: string
  status: "Review" | "Quote" | "Revision"
  isSelected?: boolean
}

interface EmailThread {
  id: string
  subject: string
  messages: {
    id: string
    sender: string
    senderEmail: string
    content: string
    time: string
    isOutgoing?: boolean
  }[]
}

const mockEmails: Email[] = [
  {
    id: "1",
    sender: "Greg Hartlett",
    senderEmail: "gregg.hartlett@abpharma.com",
    subject: "Pharmaceutical RFQ",
    preview: "Hi there, we're looking at your HC40 heat exchanger for a new pharma line...",
    time: "3H",
    status: "Review"
  },
  {
    id: "2",
    sender: "Tim Evans",
    senderEmail: "tim.evans@techco.com",
    subject: "Heat Exchanger quote",
    preview: "Yes, 170 deg inflow temp requirements for our new facility...",
    time: "5H",
    status: "Review"
  },
  {
    id: "3",
    sender: "Karen Hughes",
    senderEmail: "karen@manufacturing.com",
    subject: "Fittings compatibility",
    preview: "Can you confirm the brass fittings are compatible with our existing system...",
    time: "6H",
    status: "Quote"
  },
  {
    id: "4",
    sender: "Kenneth Bao",
    senderEmail: "kenneth@flowtech.com",
    subject: "Flow rate B40",
    preview: "Hi, we checked the specifications and need clarification on flow rates...",
    time: "17H",
    status: "Review"
  },
  {
    id: "5",
    sender: "Declan Osbourn",
    senderEmail: "declan@industrial.com",
    subject: "Spec change for order #45663",
    preview: "Morning guys, sorry to bother you but we need to modify the order...",
    time: "19H",
    status: "Revision"
  },
  {
    id: "6",
    sender: "Sarah Martinez",
    senderEmail: "s.martinez@petrochemicals.com",
    subject: "Corrosion resistance inquiry",
    preview: "We're evaluating heat exchangers for a corrosive environment...",
    time: "1D",
    status: "Review"
  },
  {
    id: "7",
    sender: "David Chen",
    senderEmail: "dchen@foodprocessing.com",
    subject: "Food grade requirements",
    preview: "Looking for FDA compliant heat exchangers for our dairy operation...",
    time: "2D",
    status: "Quote"
  }
]

const mockThreads: { [key: string]: EmailThread } = {
  "1": {
    id: "1",
    subject: "Pharmaceutical RFQ",
    messages: [
      {
        id: "1",
        sender: "Greg Hartlett",
        senderEmail: "gregg.hartlett@abpharma.com",
        content: `Hi there,

We're looking at your HC40 heat exchanger for a new pharma line. Heat duty is 1.5 MW, hot side flow rate 20t / hr.

Two questions: what are the dimensions, and can it withstand chlorinated solvents?

Greg`,
        time: "09:28"
      }
    ]
  },
  "2": {
    id: "2",
    subject: "Heat Exchanger quote",
    messages: [
      {
        id: "1",
        sender: "Tim Evans",
        senderEmail: "tim.evans@techco.com",
        content: `Hello HRS team,

We're expanding our facility and need a heat exchanger for our new production line.

Requirements:
- 170°C inflow temperature
- 50 L/min flow rate
- Must handle viscous fluids
- Budget around £35,000

Can you recommend a suitable model and provide a quote?

Best regards,
Tim Evans
Senior Engineer, TechCo Solutions`,
        time: "14:22"
      },
      {
        id: "2",
        sender: "HRS support",
        senderEmail: "info@hrs-heat.com",
        content: `Hi Tim,

Thanks for your inquiry. Based on your requirements, I'd recommend our H20 series heat exchanger.

Key specs:
- Handles up to 200°C
- Perfect for viscous fluids
- Flow rate capacity: 80 L/min
- Price: £32,500

Would you like me to send over detailed specifications?

Best,
Sarah
HRS Sales Team`,
        time: "15:45",
        isOutgoing: true
      },
      {
        id: "3",
        sender: "Tim Evans",
        senderEmail: "tim.evans@techco.com",
        content: `Hi Sarah,

Yes, please send the detailed specs. Also, what's the lead time on this model?

We're looking to have it installed by March 2024.

Thanks,
Tim`,
        time: "16:10"
      }
    ]
  }
}

const draftReplies: { [key: string]: string } = {
  "1": `Hi Greg,

Sounds like our HC40 would be a great fit.

All of our H-series are made with 316L stainless steel, so are fully corrosion resistant.
The dimensions are 3m x 6m x 1.5m. We offer skid-mounted or pad-mounted.

Would you like to schedule a call to discuss the details?

All the best,
HRS team`,
  "2": `Hi Tim,

I have the detailed specifications ready for the H20 series.

Lead time is typically 6-8 weeks from order confirmation, so we can easily meet your March 2024 deadline.

I'll send over the technical datasheet and installation requirements now. 

Would you like to schedule a site visit to discuss the installation requirements?

Best regards,
Sarah
HRS Sales Team`
}

export default function SalesPage() {
  const [selectedEmail, setSelectedEmail] = useState<Email>(mockEmails[0])
  const [replyText, setReplyText] = useState(draftReplies["1"])

  const handleEmailSelect = (email: Email) => {
    setSelectedEmail(email)
    setReplyText(draftReplies[email.id] || "")
  }

  const currentThread = mockThreads[selectedEmail.id] || mockThreads["1"]

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Email List */}
      <div className="w-96 bg-white">
        <div className="p-6 bg-white flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Sales Enquiries</h1>
          <div className="w-5 h-5">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
            </svg>
          </div>
        </div>
        
        <div className="overflow-y-auto">
          {mockEmails.map((email) => (
            <div
              key={email.id}
              className={`p-3 cursor-pointer transition-colors border rounded-lg mx-2 mb-2 ${
                selectedEmail.id === email.id ? "bg-blue-50 border-blue-500" : "hover:bg-gray-50 border-transparent"
              }`}
              onClick={() => handleEmailSelect(email)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-base text-gray-900 mb-1">{email.sender}</div>
                  <div className="font-medium text-base text-gray-900 mb-2">{email.subject}</div>
                  <div className="text-sm text-gray-500 line-clamp-2">{email.preview}</div>
                </div>
                <div className="flex flex-col items-end space-y-2 ml-4">
                  <div className="text-sm text-gray-500 font-medium">{email.time}</div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    email.status === "Review" ? "bg-yellow-100 text-yellow-800" : 
                    email.status === "Quote" ? "bg-orange-100 text-orange-800" : 
                    "bg-blue-100 text-blue-800"
                  }`}>
                    {email.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Email Thread */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="px-6 py-4 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-xl font-semibold text-gray-900">{currentThread.subject}</h2>
                {selectedEmail.id === "1" && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    HC40
                    <button className="hover:bg-blue-200 rounded-full p-0.5">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedEmail.id === "2" && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    H20
                    <button className="hover:bg-green-200 rounded-full p-0.5">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
              </div>
              <div className="text-sm text-gray-500">
                To: HRS technical enquiries
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 bg-white">
          {currentThread.messages.map((message) => (
            <div key={message.id} className="bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm font-medium text-gray-700">
                    {message.sender.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{message.sender}</div>
                    <div className="text-sm text-gray-500">{message.senderEmail}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">{message.time}</div>
              </div>
              <div className="whitespace-pre-line text-sm leading-relaxed text-gray-700">
                {message.content}
              </div>
            </div>
          ))}
          
          {/* AI-generated insights */}
          <div className="space-y-2 mb-4">
            {selectedEmail.id === "1" && (
              <>
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-xs text-blue-700">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>Detected enquiry for HC40</span>
                    <button className="text-blue-600 hover:text-blue-800 underline">Open</button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full text-xs text-green-700">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Read dimensions from</span>
                    <button className="text-green-600 hover:text-green-800 underline">datasheet</button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full text-xs text-green-700">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Read material from</span>
                    <button className="text-green-600 hover:text-green-800 underline">brochure</button>
                  </div>
                </div>
              </>
            )}
            {selectedEmail.id === "2" && (
              <>
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-xs text-blue-700">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <span>Detected enquiry for H20</span>
                    <button className="text-blue-600 hover:text-blue-800 underline">Open</button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full text-xs text-green-700">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Read lead time from</span>
                    <button className="text-green-600 hover:text-green-800 underline">production schedule</button>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full text-xs text-green-700">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Read specs from</span>
                    <button className="text-green-600 hover:text-green-800 underline">H20 datasheet</button>
                  </div>
                </div>
              </>
            )}
            <div className="flex items-center justify-center">
              <div className="flex items-center space-x-2 px-3 py-1 bg-orange-50 border border-orange-200 rounded-full text-xs text-orange-700">
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                <span>Draft auto-generated</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compose - Draft */}
        <div className="bg-white px-6 py-4">
          <div className="space-y-4 border border-gray-200 rounded-lg shadow-sm p-4">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>From: HRS support &lt;info@hrs-heat.com&gt;</span>
              <span>To: {selectedEmail.senderEmail}</span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                Draft
              </span>
            </div>
            
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="w-full h-56 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <Paperclip className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <Smile className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <Link className="h-5 w-5" />
                </button>
              </div>
              <div className="flex items-center space-x-3">
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-100">
                  <Trash2 className="h-5 w-5" />
                </button>
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors">
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}