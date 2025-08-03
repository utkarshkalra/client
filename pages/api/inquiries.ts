import type { NextApiRequest, NextApiResponse } from "next";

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

// Mock data - in a real app, this would come from a database
const mockInquiries: Inquiry[] = [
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
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    // Return all inquiries
    res.status(200).json(mockInquiries);
  } else if (req.method === "POST") {
    // Create new inquiry
    const newInquiry: Inquiry = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    mockInquiries.push(newInquiry);
    res.status(201).json(newInquiry);
  } else if (req.method === "PUT") {
    // Update inquiry status
    const { id, status } = req.body;
    const inquiry = mockInquiries.find((inq) => inq.id === id);

    if (inquiry) {
      inquiry.status = status;
      res.status(200).json(inquiry);
    } else {
      res.status(404).json({ error: "Inquiry not found" });
    }
  } else {
    res.setHeader("Allow", ["GET", "POST", "PUT"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
