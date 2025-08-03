import { useState } from "react";
import { useRouter } from "next/router";
import {
  HiArrowLeft,
  HiEye,
  HiCheck,
  HiX,
  HiPhone,
  HiMail,
  HiCalendar,
} from "react-icons/hi";

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: "pending" | "in-progress" | "completed" | "rejected";
  createdAt: string;
  priority: "low" | "medium" | "high";
}

const InquiriesPage = () => {
  const router = useRouter();
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [filter, setFilter] = useState("all");

  // Mock data - in real app, this would come from API
  const [inquiries] = useState<Inquiry[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@email.com",
      phone: "+91 98765 43210",
      service: "GST Registration",
      message:
        "I need help with GST registration for my new business. Please provide guidance on the required documents and process.",
      status: "pending",
      createdAt: "2024-01-15T10:30:00Z",
      priority: "high",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@email.com",
      phone: "+91 87654 32109",
      service: "Income Tax Filing",
      message:
        "Looking for assistance with income tax filing for FY 2023-24. Have all documents ready.",
      status: "in-progress",
      createdAt: "2024-01-14T15:45:00Z",
      priority: "medium",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike.johnson@email.com",
      phone: "+91 76543 21098",
      service: "Company Registration",
      message:
        "Want to register a private limited company. Need complete guidance on the process and requirements.",
      status: "completed",
      createdAt: "2024-01-13T09:20:00Z",
      priority: "high",
    },
    {
      id: "4",
      name: "Sarah Wilson",
      email: "sarah.wilson@email.com",
      phone: "+91 65432 10987",
      service: "TDS Filing",
      message:
        "Need help with TDS filing for my business. Have some queries about the process.",
      status: "pending",
      createdAt: "2024-01-12T14:15:00Z",
      priority: "low",
    },
  ]);

  const filteredInquiries = inquiries.filter((inquiry) => {
    if (filter === "all") return true;
    return inquiry.status === filter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-100 text-orange-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push("/admin")}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <HiArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Inquiries</h1>
                <p className="text-gray-600">
                  Manage incoming customer inquiries
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Inquiries</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Inquiries List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  Inquiries ({filteredInquiries.length})
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {filteredInquiries.map((inquiry) => (
                  <div
                    key={inquiry.id}
                    className={`p-6 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedInquiry?.id === inquiry.id ? "bg-orange-50" : ""
                    }`}
                    onClick={() => setSelectedInquiry(inquiry)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-gray-900">
                            {inquiry.name}
                          </h4>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(
                              inquiry.priority
                            )}`}
                          >
                            {inquiry.priority}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                              inquiry.status
                            )}`}
                          >
                            {inquiry.status}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-2">{inquiry.service}</p>
                        <p className="text-sm text-gray-500 mb-3">
                          {inquiry.message.substring(0, 100)}...
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <HiMail className="w-4 h-4 mr-1" />
                            {inquiry.email}
                          </span>
                          <span className="flex items-center">
                            <HiPhone className="w-4 h-4 mr-1" />
                            {inquiry.phone}
                          </span>
                          <span className="flex items-center">
                            <HiCalendar className="w-4 h-4 mr-1" />
                            {formatDate(inquiry.createdAt)}
                          </span>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <HiEye className="w-5 h-5 text-gray-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry Details */}
          <div className="lg:col-span-1">
            {selectedInquiry ? (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="px-6 py-4 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Inquiry Details
                  </h3>
                </div>
                <div className="p-6 space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {selectedInquiry.name}
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <HiMail className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">
                          {selectedInquiry.email}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <HiPhone className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">
                          {selectedInquiry.phone}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <HiCalendar className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="text-gray-600">
                          {formatDate(selectedInquiry.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">
                      Service Required
                    </h5>
                    <p className="text-gray-600">{selectedInquiry.service}</p>
                  </div>

                  <div>
                    <h5 className="font-medium text-gray-900 mb-2">Message</h5>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {selectedInquiry.message}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-3 py-1 text-sm rounded-full ${getStatusColor(
                        selectedInquiry.status
                      )}`}
                    >
                      {selectedInquiry.status}
                    </span>
                    <span
                      className={`px-3 py-1 text-sm rounded-full ${getPriorityColor(
                        selectedInquiry.priority
                      )}`}
                    >
                      {selectedInquiry.priority} priority
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-medium text-gray-900">Actions</h5>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                        <HiCheck className="w-4 h-4 mr-2" />
                        Mark Complete
                      </button>
                      <button className="flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                        <HiX className="w-4 h-4 mr-2" />
                        Reject
                      </button>
                    </div>
                    <button className="w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                      Contact Customer
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="text-center text-gray-500">
                  <HiEye className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Select an inquiry to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InquiriesPage;
