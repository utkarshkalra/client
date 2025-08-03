import { useRouter } from "next/router";
import { useState } from "react";
import { HiViewList, HiPencil, HiChartBar, HiCog } from "react-icons/hi";

const AdminDashboard = () => {
  const router = useRouter();
  const [stats] = useState({
    totalInquiries: 24,
    pendingInquiries: 8,
    totalBlogs: 12,
    totalViews: 15420,
  });

  const adminCards = [
    {
      title: "Inquiries",
      count: stats.totalInquiries,
      pending: stats.pendingInquiries,
      icon: HiViewList,
      color: "bg-blue-500",
      href: "/admin/inquiries",
    },
    {
      title: "Blog Posts",
      count: stats.totalBlogs,
      pending: 0,
      icon: HiPencil,
      color: "bg-green-500",
      href: "/admin/blog",
    },
    {
      title: "Analytics",
      count: stats.totalViews,
      pending: 0,
      icon: HiChartBar,
      color: "bg-purple-500",
      href: "/admin/analytics",
    },
    {
      title: "Settings",
      count: 0,
      pending: 0,
      icon: HiCog,
      color: "bg-gray-500",
      href: "/admin/settings",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Admin Dashboard
              </h1>
              <p className="text-gray-600">
                Manage your website content and inquiries
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Admin</span>
              <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {adminCards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border p-6 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => router.push(card.href)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {card.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {card.count}
                  </p>
                  {card.pending > 0 && (
                    <p className="text-sm text-orange-600 font-medium">
                      {card.pending} pending
                    </p>
                  )}
                </div>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <card.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Inquiries */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Recent Inquiries
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      GST Registration
                    </p>
                    <p className="text-sm text-gray-600">
                      John Doe • 2 hours ago
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
                    Pending
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      Income Tax Filing
                    </p>
                    <p className="text-sm text-gray-600">
                      Jane Smith • 5 hours ago
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                    Completed
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      Company Registration
                    </p>
                    <p className="text-sm text-gray-600">
                      Mike Johnson • 1 day ago
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    In Progress
                  </span>
                </div>
              </div>
              <button
                onClick={() => router.push("/admin/inquiries")}
                className="w-full mt-4 bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors"
              >
                View All Inquiries
              </button>
            </div>
          </div>

          {/* Recent Blog Posts */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Recent Blog Posts
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      GST Filing Guide 2024
                    </p>
                    <p className="text-sm text-gray-600">
                      Published • 1 day ago
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">1.2k views</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Tax Saving Tips</p>
                    <p className="text-sm text-gray-600">
                      Published • 3 days ago
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">856 views</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      Business Registration Process
                    </p>
                    <p className="text-sm text-gray-600">
                      Published • 1 week ago
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">2.1k views</span>
                </div>
              </div>
              <button
                onClick={() => router.push("/admin/blog")}
                className="w-full mt-4 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors"
              >
                Manage Blog Posts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
