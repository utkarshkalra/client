import type { NextApiRequest, NextApiResponse } from "next";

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

// Mock data - in a real app, this would come from a database
const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "GST Filing Guide 2024: Complete Step-by-Step Process",
    excerpt:
      "Learn everything you need to know about GST filing in 2024. From registration to filing returns, we cover it all.",
    content:
      "This is the full content of the GST filing guide. It includes detailed information about the GST registration process, required documents, filing procedures, and common issues that businesses face during GST compliance.",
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
    content:
      "Here are the top 10 tax saving tips that can help you reduce your tax liability legally. These include investments in tax-saving instruments, deductions for home loan interest, and other legitimate ways to save on taxes.",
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
    content:
      "Starting a business in India requires proper registration. This guide covers different business structures like proprietorship, partnership, LLP, and private limited company. We explain the registration process, required documents, and timelines for each type.",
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
    content:
      "The government has announced new income tax slabs for FY 2024-25. This article explains the new tax structure, rates, and how it affects different income groups. We also provide tips on tax planning under the new regime.",
    author: "Tax Expert",
    status: "draft",
    views: 0,
    tags: ["Income Tax", "Tax Slabs", "2024"],
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    // Return all blog posts
    res.status(200).json(mockBlogPosts);
  } else if (req.method === "POST") {
    // Create new blog post
    const newPost: BlogPost = {
      id: Date.now().toString(),
      ...req.body,
      views: 0,
      publishedAt:
        req.body.status === "published" ? new Date().toISOString() : undefined,
    };

    mockBlogPosts.push(newPost);
    res.status(201).json(newPost);
  } else if (req.method === "PUT") {
    // Update blog post
    const { id, ...updateData } = req.body;
    const postIndex = mockBlogPosts.findIndex((post) => post.id === id);

    if (postIndex !== -1) {
      mockBlogPosts[postIndex] = {
        ...mockBlogPosts[postIndex],
        ...updateData,
        publishedAt:
          updateData.status === "published" &&
          !mockBlogPosts[postIndex].publishedAt
            ? new Date().toISOString()
            : mockBlogPosts[postIndex].publishedAt,
      };
      res.status(200).json(mockBlogPosts[postIndex]);
    } else {
      res.status(404).json({ error: "Blog post not found" });
    }
  } else if (req.method === "DELETE") {
    // Delete blog post
    const { id } = req.query;
    const postIndex = mockBlogPosts.findIndex((post) => post.id === id);

    if (postIndex !== -1) {
      mockBlogPosts.splice(postIndex, 1);
      res.status(200).json({ message: "Blog post deleted successfully" });
    } else {
      res.status(404).json({ error: "Blog post not found" });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
