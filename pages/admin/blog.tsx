import { useState } from "react";
import { useRouter } from "next/router";
import {
  HiArrowLeft,
  HiPlus,
  HiPencil,
  HiTrash,
  HiEye,
  HiCalendar,
  HiUser,
} from "react-icons/hi";
import BlogEditor from "../../components/BlogEditor";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  status: "draft" | "published";
  publishedAt?: string;
  views: number;
  tags: string[];
}

const BlogPage = () => {
  const router = useRouter();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [filter, setFilter] = useState("all");

  // Mock data - in real app, this would come from API
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([
    {
      id: "1",
      title: "GST Filing Guide 2024: Complete Step-by-Step Process",
      excerpt:
        "Learn everything you need to know about GST filing in 2024. From registration to filing returns, we cover it all.",
      content: "This is the full content of the GST filing guide...",
      author: "Tax Expert",
      status: "published",
      publishedAt: "2024-01-15T10:00:00Z",
      views: 1240,
      tags: ["GST", "Tax Filing", "Guide"],
    },
    {
      id: "2",
      title: "Top 10 Tax Saving Tips for FY 2023-24",
      excerpt:
        "Discover the best ways to save taxes legally and maximize your returns for the financial year 2023-24.",
      content: "Here are the top 10 tax saving tips...",
      author: "Tax Expert",
      status: "published",
      publishedAt: "2024-01-12T14:30:00Z",
      views: 856,
      tags: ["Tax Saving", "FY 2023-24", "Tips"],
    },
    {
      id: "3",
      title: "Business Registration Process: A Complete Guide",
      excerpt:
        "Step-by-step guide to register your business in India. From choosing the right structure to getting your certificate.",
      content: "Starting a business in India requires proper registration...",
      author: "Business Expert",
      status: "published",
      publishedAt: "2024-01-10T09:15:00Z",
      views: 2100,
      tags: ["Business Registration", "Company", "Guide"],
    },
    {
      id: "4",
      title: "Income Tax Slabs 2024: What You Need to Know",
      excerpt:
        "Updated income tax slabs and rates for FY 2024-25. Plan your taxes better with our comprehensive guide.",
      content: "The government has announced new income tax slabs...",
      author: "Tax Expert",
      status: "draft",
      views: 0,
      tags: ["Income Tax", "Tax Slabs", "2024"],
    },
  ]);

  const filteredPosts = blogPosts.filter((post) => {
    if (filter === "all") return true;
    return post.status === filter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800";
      case "draft":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not published";
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleCreatePost = () => {
    setShowCreateForm(true);
    setSelectedPost(null);
  };

  const handleEditPost = (post: BlogPost) => {
    setSelectedPost(post);
    setShowCreateForm(true);
  };

  const handleDeletePost = (postId: string) => {
    if (confirm("Are you sure you want to delete this post?")) {
      setBlogPosts(blogPosts.filter((post) => post.id !== postId));
    }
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
                <h1 className="text-3xl font-bold text-gray-900">
                  Blog Management
                </h1>
                <p className="text-gray-600">Create and manage blog posts</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Posts</option>
                <option value="published">Published</option>
                <option value="draft">Drafts</option>
              </select>
              <button
                onClick={() => router.push("/admin/blog/create")}
                className="flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                <HiPlus className="w-4 h-4 mr-2" />
                New Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Blog Posts List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  Blog Posts ({filteredPosts.length})
                </h3>
              </div>
              <div className="divide-y divide-gray-200">
                {filteredPosts.map((post) => (
                  <div key={post.id} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-gray-900">
                            {post.title}
                          </h4>
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                              post.status
                            )}`}
                          >
                            {post.status}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-3">{post.excerpt}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center">
                            <HiUser className="w-4 h-4 mr-1" />
                            {post.author}
                          </span>
                          <span className="flex items-center">
                            <HiCalendar className="w-4 h-4 mr-1" />
                            {formatDate(post.publishedAt)}
                          </span>
                          <span>{post.views} views</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() =>
                            router.push(`/admin/blog/edit/${post.id}`)
                          }
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <HiPencil className="w-4 h-4 text-gray-400" />
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <HiTrash className="w-4 h-4 text-red-400" />
                        </button>
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="View"
                        >
                          <HiEye className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Create/Edit Form */}
          <div className="lg:col-span-1">
            {showCreateForm ? (
              <div className="bg-white rounded-lg shadow-sm border">
                <div className="px-6 py-4 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedPost ? "Edit Post" : "Create New Post"}
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedPost?.title || ""}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Enter post title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Excerpt
                    </label>
                    <textarea
                      defaultValue={selectedPost?.excerpt || ""}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Enter post excerpt"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Content
                    </label>
                    <BlogEditor
                      content={selectedPost?.content || ""}
                      onChange={(content) => {
                        // Handle content change
                        console.log("Content changed:", content);
                      }}
                      placeholder="Start writing your blog post..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      defaultValue={selectedPost?.tags.join(", ") || ""}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="e.g., Tax, GST, Guide"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      defaultValue={selectedPost?.status || "draft"}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                      {selectedPost ? "Update Post" : "Create Post"}
                    </button>
                    <button
                      onClick={() => {
                        setShowCreateForm(false);
                        setSelectedPost(null);
                      }}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <div className="text-center text-gray-500">
                  <HiPlus className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Click &quot;New Post&quot; to create a blog post</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
