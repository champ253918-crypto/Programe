"use client";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => <p>กำลังโหลด Editor...</p>,
});

interface QuillEditorProps {
  value?: string;
  onChange?: (value: string) => void;
}
// This modules object configures editor features like toolbar
const modules = {
  // toolbar what tools appear in the UI
  toolbar: [
    [{ header: [1, 2, 3, 4, 5, false] }],
    ["bold", "italic", "underline"],
    [{ color: [] }, { background: [] }],
    ["blockquote", "code-block"],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ align: [] }],
    [{ size: ["small", false, "large", "huge"] }],
    ["link", "image"],
  ],
};

// Defines what is preserved in the content when editing
// (The functionality of the toolbar tools)
const formats = [
  "header",
  "bold",
  "color",
  "background",
  "italic",
  "underline",
  "blockquote",
  "code-block",
  "list",
  "align",
  "size",
  "link",
  "image",
];

const ReactEditor = ({ value, onChange }: QuillEditorProps) => {
  return (
    <div className="max-w-[1000px] mx-auto mt-10">
      <ReactQuill
        theme="snow"
        modules={modules}
        formats={formats}
        value={value} 
        onChange={onChange}
        placeholder="Write something awesome..."
      />
    </div>
  );
};

export default ReactEditor;