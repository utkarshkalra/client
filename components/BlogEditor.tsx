"use client";
import React, { useState, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";
import Heading from "@tiptap/extension-heading";
import CodeBlock from "@tiptap/extension-code-block";
import Code from "@tiptap/extension-code";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Placeholder from "@tiptap/extension-placeholder";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";

interface BlogEditorProps {
  content?: string;
  onChange?: (content: string) => void;
  placeholder?: string;
}

const BlogEditor: React.FC<BlogEditorProps> = ({
  content = "",
  onChange,
  placeholder = "Start writing your blog post...",
}) => {
  const [isClient, setIsClient] = useState(false);
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    setIsClient(true);
  }, []);

  const editor = useEditor({
    extensions: [
      StarterKit,
      BulletList,
      OrderedList,
      ListItem,
      Heading.configure({
        levels: [1, 2, 3, 4, 5, 6],
      }),
      CodeBlock.configure({
        HTMLAttributes: {
          class: "bg-gray-100 p-4 rounded-lg font-mono text-sm",
        },
      }),
      Code.configure({
        HTMLAttributes: {
          class: "bg-gray-100 px-2 py-1 rounded font-mono text-sm",
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-600 underline",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "max-w-full h-auto rounded-lg",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Underline,
      TextStyle,
      Color,
      Highlight.configure({
        HTMLAttributes: {
          class: "bg-yellow-200",
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: "border-collapse border border-gray-300",
        },
      }),
      TableRow,
      TableCell.configure({
        HTMLAttributes: {
          class: "border border-gray-300 px-4 py-2",
        },
      }),
      TableHeader.configure({
        HTMLAttributes: {
          class: "border border-gray-300 px-4 py-2 bg-gray-100 font-bold",
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
    immediatelyRender: false,
  });

  if (!editor || !isClient) {
    return (
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  const addLink = () => {
    if (linkUrl) {
      editor.chain().focus().setLink({ href: linkUrl }).run();
      setLinkUrl("");
      setShowLinkInput(false);
    }
  };

  const addImage = () => {
    if (imageUrl) {
      editor.chain().focus().setImage({ src: imageUrl }).run();
      setImageUrl("");
      setShowImageInput(false);
    }
  };

  const insertTable = () => {
    editor
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run();
  };

  const MenuBar = () => (
    <div className="border-b border-gray-200 bg-white p-4 space-y-4">
      {/* Text Formatting */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-3 py-1 rounded-lg text-sm font-bold transition-colors ${
            editor.isActive("bold")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Bold"
        >
          B
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-3 py-1 rounded-lg text-sm italic transition-colors ${
            editor.isActive("italic")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Italic"
        >
          I
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`px-3 py-1 rounded-lg text-sm underline transition-colors ${
            editor.isActive("underline")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Underline"
        >
          U
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive("highlight")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Highlight"
        >
          H
        </button>
      </div>

      {/* Headings */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive("heading", { level: 1 })
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
        >
          H1
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive("heading", { level: 2 })
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
        >
          H2
        </button>
        <button
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive("heading", { level: 3 })
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
        >
          H3
        </button>
      </div>

      {/* Lists */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive("bulletList")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Bullet List"
        >
          • List
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive("orderedList")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Numbered List"
        >
          1. List
        </button>
      </div>

      {/* Code */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={`px-3 py-1 rounded-lg text-sm font-mono transition-colors ${
            editor.isActive("code")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Inline Code"
        >
          code
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`px-3 py-1 rounded-lg text-sm font-mono transition-colors ${
            editor.isActive("codeBlock")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Code Block"
        >
          Code Block
        </button>
      </div>

      {/* Alignment */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive({ textAlign: "left" })
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Align Left"
        >
          Left
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive({ textAlign: "center" })
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Align Center"
        >
          Center
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive({ textAlign: "right" })
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Align Right"
        >
          Right
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive({ textAlign: "justify" })
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Justify"
        >
          Justify
        </button>
      </div>

      {/* Links and Media */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setShowLinkInput(true)}
          className={`px-3 py-1 rounded-lg text-sm transition-colors ${
            editor.isActive("link")
              ? "bg-orange-100 text-orange-600"
              : "hover:bg-gray-100"
          }`}
          title="Add Link"
        >
          Link
        </button>
        <button
          onClick={() => setShowImageInput(true)}
          className="px-3 py-1 rounded-lg text-sm hover:bg-gray-100 transition-colors"
          title="Add Image"
        >
          Image
        </button>
        <button
          onClick={insertTable}
          className="px-3 py-1 rounded-lg text-sm hover:bg-gray-100 transition-colors"
          title="Insert Table"
        >
          Table
        </button>
      </div>

      {/* Link Input */}
      {showLinkInput && (
        <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
          <input
            type="url"
            placeholder="Enter URL..."
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            className="flex-1 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            onKeyPress={(e) => e.key === "Enter" && addLink()}
          />
          <button
            onClick={addLink}
            className="px-3 py-1 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Add
          </button>
          <button
            onClick={() => setShowLinkInput(false)}
            className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Image Input */}
      {showImageInput && (
        <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
          <input
            type="url"
            placeholder="Enter image URL..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="flex-1 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            onKeyPress={(e) => e.key === "Enter" && addImage()}
          />
          <button
            onClick={addImage}
            className="px-3 py-1 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Add
          </button>
          <button
            onClick={() => setShowImageInput(false)}
            className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      {/* Toolbar */}
      <MenuBar />

      {/* Editor Content */}
      <div className="p-6">
        <EditorContent
          editor={editor}
          className="prose prose-lg max-w-none focus:outline-none"
        />
      </div>
    </div>
  );
};

export default BlogEditor;
