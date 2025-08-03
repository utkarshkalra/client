import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { HiArrowLeft, HiSave, HiEye, HiEyeOff } from "react-icons/hi";
import BlogEditor from "../../../../components/BlogEditor";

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

const EditBlogPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [showPreview, setShowPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [blogData, setBlogData] = useState<BlogPost>({
    id: "",
    title: "",
    excerpt: "",
    content: "",
    author: "",
    status: "draft",
    publishedAt: undefined,
    views: 0,
    tags: [],
  });

  useEffect(() => {
    if (id && typeof id === "string") {
      fetchBlogPost(id);
    }
  }, [id]);

  const fetchBlogPost = async (postId: string) => {
    try {
      const response = await fetch(`/api/blog/${postId}`);
      if (response.ok) {
        const post = await response.json();
        setBlogData(post);
      } else {
        alert("Blog post not found");
        router.push("/admin/blog");
      }
    } catch (error) {
      console.error("Error fetching blog post:", error);
      alert("Failed to load blog post");
      router.push("/admin/blog");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (status: "draft" | "published") => {
    if (!blogData.title.trim()) {
      alert("Please enter a title for your blog post");
      return;
    }

    if (!blogData.content.trim()) {
      alert("Please add some content to your blog post");
      return;
    }

    setIsSaving(true);
    try {
      const response = await fetch(`/api/blog/${blogData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...blogData,
          status,
        }),
      });

      if (response.ok) {
        alert(
          status === "published"
            ? "Blog post updated and published successfully!"
            : "Draft updated successfully!"
        );
        router.push("/admin/blog");
      } else {
        throw new Error("Failed to update blog post");
      }
    } catch (error) {
      console.error("Error updating blog post:", error);
      alert("Failed to update blog post. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleContentChange = (content: string) => {
    setBlogData((prev) => ({ ...prev, content }));
  };

  const handleTagsChange = (tagsString: string) => {
    const tags = tagsString
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
    setBlogData((prev) => ({ ...prev, tags }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blog post...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push("/admin/blog")}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <HiArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Edit Blog Post
                </h1>
                <p className="text-gray-600">Update your blog content</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {showPreview ? (
                  <HiEyeOff className="w-4 h-4 mr-2" />
                ) : (
                  <HiEye className="w-4 h-4 mr-2" />
                )}
                {showPreview ? "Hide Preview" : "Preview"}
              </button>
              <button
                onClick={() => handleSave("draft")}
                disabled={isSaving}
                className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50"
              >
                <HiSave className="w-4 h-4 mr-2" />
                {isSaving ? "Saving..." : "Save Draft"}
              </button>
              <button
                onClick={() => handleSave("published")}
                disabled={isSaving}
                className="flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
              >
                <HiSave className="w-4 h-4 mr-2" />
                {isSaving ? "Updating..." : "Update & Publish"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Editor Section */}
          <div className="lg:col-span-2">
            {/* Blog Post Details */}
            <div className="bg-white rounded-lg shadow-sm border mb-6">
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={blogData.title}
                    onChange={(e) =>
                      setBlogData((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Enter your blog post title..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Excerpt
                  </label>
                  <textarea
                    value={blogData.excerpt}
                    onChange={(e) =>
                      setBlogData((prev) => ({
                        ...prev,
                        excerpt: e.target.value,
                      }))
                    }
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Write a brief excerpt for your blog post..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={blogData.tags.join(", ")}
                    onChange={(e) => handleTagsChange(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g., Tax, GST, Guide"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author
                  </label>
                  <input
                    type="text"
                    value={blogData.author}
                    onChange={(e) =>
                      setBlogData((prev) => ({
                        ...prev,
                        author: e.target.value,
                      }))
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Enter author name..."
                  />
                </div>
              </div>
            </div>

            {/* Rich Text Editor */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">Content</h3>
              </div>
              <BlogEditor
                content={blogData.content}
                onChange={handleContentChange}
                placeholder="Start writing your blog post..."
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Preview */}
            {showPreview && (
              <div className="bg-white rounded-lg shadow-sm border mb-6">
                <div className="px-6 py-4 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Preview
                  </h3>
                </div>
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-gray-900 mb-4">
                    {blogData.title || "Untitled"}
                  </h1>
                  {blogData.excerpt && (
                    <p className="text-gray-600 mb-4 italic">
                      {blogData.excerpt}
                    </p>
                  )}
                  <div
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: blogData.content }}
                  />
                </div>
              </div>
            )}

            {/* Post Settings */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  Post Settings
                </h3>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={blogData.status}
                    onChange={(e) =>
                      setBlogData((prev) => ({
                        ...prev,
                        status: e.target.value as "draft" | "published",
                      }))
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Word Count
                  </label>
                  <p className="text-sm text-gray-600">
                    {
                      blogData.content
                        .split(/\s+/)
                        .filter((word) => word.length > 0).length
                    }{" "}
                    words
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reading Time
                  </label>
                  <p className="text-sm text-gray-600">
                    ~
                    {Math.ceil(
                      blogData.content
                        .split(/\s+/)
                        .filter((word) => word.length > 0).length / 200
                    )}{" "}
                    minutes
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Views
                  </label>
                  <p className="text-sm text-gray-600">
                    {blogData.views} views
                  </p>
                </div>

                {blogData.publishedAt && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Published At
                    </label>
                    <p className="text-sm text-gray-600">
                      {new Date(blogData.publishedAt).toLocaleDateString()}
                    </p>
                  </div>
                )}

                {blogData.tags.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {blogData.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border mt-6">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  Quick Actions
                </h3>
              </div>
              <div className="p-6 space-y-3">
                <button
                  onClick={() => handleSave("draft")}
                  disabled={isSaving}
                  className="w-full flex items-center justify-center px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50"
                >
                  <HiSave className="w-4 h-4 mr-2" />
                  {isSaving ? "Saving..." : "Save Draft"}
                </button>
                <button
                  onClick={() => handleSave("published")}
                  disabled={isSaving}
                  className="w-full flex items-center justify-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
                >
                  <HiSave className="w-4 h-4 mr-2" />
                  {isSaving ? "Updating..." : "Update & Publish"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditBlogPage;
