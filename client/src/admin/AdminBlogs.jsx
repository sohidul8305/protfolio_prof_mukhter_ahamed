import { useState, useEffect, useRef, useCallback } from "react";
import { useAdmin } from "../hooks/useAdmin";
import { useNavigate } from "react-router";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/* ─── Toast ─── */
function Toast({ toasts }) {
  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl text-sm font-medium
            backdrop-blur border transition-all duration-300
            ${
              t.type === "success"
                ? "bg-green-950/90 border-green-700 text-green-300"
                : t.type === "error"
                  ? "bg-red-950/90 border-red-700 text-red-300"
                  : "bg-blue-950/90 border-blue-700 text-blue-300"
            }`}
          style={{ animation: "slideIn 0.25s ease" }}
        >
          {t.type === "success" && (
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
            </svg>
          )}
          {t.type === "error" && (
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
              <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z" />
            </svg>
          )}
          {t.type === "info" && (
            <svg
              className="animate-spin"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          )}
          {t.message}
        </div>
      ))}
      <style>{`@keyframes slideIn { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:translateX(0); } }`}</style>
    </div>
  );
}

/* ─── Delete Confirm Modal ─── */
function DeleteModal({ blog, onConfirm, onCancel }) {
  if (!blog) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-gray-950 border border-red-900/50 rounded-2xl p-6 w-80 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-red-950 flex items-center justify-center flex-shrink-0">
            <svg
              width="18"
              height="18"
              fill="currentColor"
              className="text-red-400"
              viewBox="0 0 16 16"
            >
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
              <path
                fillRule="evenodd"
                d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"
              />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-white text-sm">Delete Blog?</p>
            <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">
              {blog.title}
            </p>
          </div>
        </div>
        <p className="text-gray-500 text-xs mb-5">
          This will permanently remove the blog and its cover image from
          storage.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 rounded-xl border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 text-sm transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2 rounded-xl bg-red-700 hover:bg-red-600 text-white text-sm font-medium transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Toolbar Button ─── */
function ToolBtn({ title, active, onClick, children }) {
  return (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-150
        ${
          active
            ? "bg-blue-600 text-white shadow-inner shadow-blue-900"
            : "text-gray-400 hover:bg-gray-800 hover:text-white"
        }`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <div className="w-px h-6 bg-gray-700 mx-1" />;
}

/* ─── Rich Text Editor ─── */
function RichEditor({ onMount, onChange, onToast }) {
  const editorRef = useRef(null);
  const [activeFormats, setActiveFormats] = useState({});
  const [imgUploading, setImgUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    onMount?.({
      reset: () => {
        if (editorRef.current) editorRef.current.innerHTML = "";
      },
      getHTML: () => editorRef.current?.innerHTML || "",
    });
  }, []);

  const exec = useCallback((cmd, val = null) => {
    document.execCommand(cmd, false, val);
    editorRef.current?.focus();
    updateFormats();
  }, []);

  const updateFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      underline: document.queryCommandState("underline"),
      strikeThrough: document.queryCommandState("strikeThrough"),
      insertUnorderedList: document.queryCommandState("insertUnorderedList"),
      insertOrderedList: document.queryCommandState("insertOrderedList"),
      justifyLeft: document.queryCommandState("justifyLeft"),
      justifyCenter: document.queryCommandState("justifyCenter"),
      justifyRight: document.queryCommandState("justifyRight"),
    });
  };

  const handleInput = () => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
    updateFormats();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      exec("insertHTML", "&nbsp;&nbsp;&nbsp;&nbsp;");
    }
  };

  const insertLink = () => {
    const sel = window.getSelection();
    const selectedText = sel?.toString();
    const url = window.prompt("Enter URL:", "https://");
    if (url) {
      if (selectedText) {
        exec("createLink", url);
      } else {
        exec("insertHTML", `<a href="${url}" target="_blank">${url}</a>`);
      }
    }
  };

  const onFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImgUploading(true);
    onToast?.("info", "Uploading image…");
    const fd = new FormData();
    fd.append("image", file);
    try {
      const res = await fetch(`${API}/upload`, { method: "POST", body: fd });
      const data = await res.json();
      exec("insertImage", data.imageUrl);
      onToast?.("success", "Image inserted");
    } catch {
      onToast?.("error", "Image upload failed");
    } finally {
      setImgUploading(false);
      e.target.value = "";
    }
  };

  const colors = [
    "#ffffff",
    "#93c5fd",
    "#6ee7b7",
    "#fcd34d",
    "#f87171",
    "#c4b5fd",
    "#fb923c",
  ];

  return (
    <div className="border border-blue-900 rounded-2xl overflow-hidden bg-black focus-within:border-blue-500 transition-colors">
      <div className="flex flex-wrap items-center gap-0.5 px-3 py-2 bg-gray-950 border-b border-blue-900">
        <select
          onMouseDown={(e) => e.stopPropagation()}
          onChange={(e) => {
            exec("formatBlock", e.target.value);
            e.target.value = "";
            editorRef.current?.focus();
          }}
          defaultValue=""
          className="bg-gray-800 text-gray-300 text-xs rounded-lg px-2 py-1.5 border border-gray-700 focus:outline-none focus:border-blue-500 mr-1"
        >
          <option value="" disabled>
            Heading
          </option>
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
          <option value="h4">H4</option>
          <option value="p">Normal</option>
          <option value="blockquote">Quote</option>
          <option value="pre">Code</option>
        </select>
        <Divider />
        <ToolBtn
          title="Bold"
          active={activeFormats.bold}
          onClick={() => exec("bold")}
        >
          <span style={{ fontFamily: "Georgia, serif", fontWeight: 900 }}>
            B
          </span>
        </ToolBtn>
        <ToolBtn
          title="Italic"
          active={activeFormats.italic}
          onClick={() => exec("italic")}
        >
          <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
            I
          </span>
        </ToolBtn>
        <ToolBtn
          title="Underline"
          active={activeFormats.underline}
          onClick={() => exec("underline")}
        >
          <span className="underline">U</span>
        </ToolBtn>
        <ToolBtn
          title="Strikethrough"
          active={activeFormats.strikeThrough}
          onClick={() => exec("strikeThrough")}
        >
          <span className="line-through">S</span>
        </ToolBtn>
        <Divider />
        <ToolBtn
          title="Align Left"
          active={activeFormats.justifyLeft}
          onClick={() => exec("justifyLeft")}
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M2 12.5a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5zm0-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm0-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5zm0-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5z" />
          </svg>
        </ToolBtn>
        <ToolBtn
          title="Center"
          active={activeFormats.justifyCenter}
          onClick={() => exec("justifyCenter")}
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M4 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5zm2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z" />
          </svg>
        </ToolBtn>
        <ToolBtn
          title="Align Right"
          active={activeFormats.justifyRight}
          onClick={() => exec("justifyRight")}
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M6 12.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5zm4-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zm-4-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5z" />
          </svg>
        </ToolBtn>
        <Divider />
        <ToolBtn
          title="Bullet List"
          active={activeFormats.insertUnorderedList}
          onClick={() => exec("insertUnorderedList")}
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M5 3.5h10a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zm0 4h10a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zm0 4h10a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zM1.5 3a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm0 4a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1zm0 4a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1z" />
          </svg>
        </ToolBtn>
        <ToolBtn
          title="Numbered List"
          active={activeFormats.insertOrderedList}
          onClick={() => exec("insertOrderedList")}
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M5 3.5h10a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zm0 4h10a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zm0 4h10a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zM1 2.5h1v1H1v1h1v.5H1V6H0V2h1v.5zm1 7.5H0v-.5l1-1H0V8h2v.5l-1 1h1v.5zm0 3H0v-1h1v-.5H0v-1h2v3H2v-.5z" />
          </svg>
        </ToolBtn>
        <Divider />
        <ToolBtn title="Insert Link" onClick={insertLink}>
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M4.715 6.542 3.343 7.914a3 3 0 1 0 4.243 4.243l1.828-1.829A3 3 0 0 0 8.586 5.5L8 6.086a1.002 1.002 0 0 0-.154.199 2 2 0 0 1 .861 3.337L6.88 11.45a2 2 0 1 1-2.83-2.83l.793-.792a4.018 4.018 0 0 1-.128-1.287z" />
            <path d="M6.586 4.672A3 3 0 0 0 7.414 9.5l.775-.776a2 2 0 0 1-.896-3.346L9.12 3.55a2 2 0 1 1 2.83 2.83l-.793.792c.112.42.155.855.128 1.287l1.372-1.372a3 3 0 1 0-4.243-4.243L6.586 4.672z" />
          </svg>
        </ToolBtn>
        <ToolBtn
          title={imgUploading ? "Uploading…" : "Insert Image"}
          onClick={() => !imgUploading && fileInputRef.current?.click()}
        >
          {imgUploading ? (
            <svg
              className="animate-spin"
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          ) : (
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
              <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
              <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z" />
            </svg>
          )}
        </ToolBtn>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFileChange}
        />
        <Divider />
        <ToolBtn
          title="Horizontal Rule"
          onClick={() => exec("insertHTML", "<hr/>")}
        >
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M12 8a.5.5 0 0 1-.5.5H4.5a.5.5 0 0 1 0-1h7a.5.5 0 0 1 .5.5z" />
          </svg>
        </ToolBtn>
        <Divider />
        <ToolBtn title="Undo" onClick={() => exec("undo")}>
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2v1z" />
            <path d="M8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466z" />
          </svg>
        </ToolBtn>
        <ToolBtn title="Redo" onClick={() => exec("redo")}>
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z" />
            <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966a.25.25 0 0 1 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z" />
          </svg>
        </ToolBtn>
        <Divider />
        <div className="flex items-center gap-1">
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                exec("foreColor", c);
              }}
              className="w-4 h-4 rounded-full border border-gray-700 hover:scale-125 transition-transform"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyUp={updateFormats}
        onMouseUp={updateFormats}
        onKeyDown={handleKeyDown}
        className="min-h-64 px-6 py-5 text-gray-200 focus:outline-none leading-relaxed"
        style={{ fontFamily: "'Georgia', serif", fontSize: "15px" }}
        data-placeholder="Start writing your blog post here..."
      />

      <style>{`
        [contenteditable]:empty:before { content: attr(data-placeholder); color: #4b5563; pointer-events: none; }
        [contenteditable] h1 { font-size: 2em; font-weight: 700; margin: .5em 0; color: #93c5fd; }
        [contenteditable] h2 { font-size: 1.6em; font-weight: 700; margin: .5em 0; color: #bfdbfe; }
        [contenteditable] h3 { font-size: 1.3em; font-weight: 600; margin: .4em 0; color: #dbeafe; }
        [contenteditable] h4 { font-size: 1.1em; font-weight: 600; margin: .3em 0; }
        [contenteditable] blockquote { border-left: 3px solid #3b82f6; padding-left: 1rem; margin: .5em 0; color: #9ca3af; font-style: italic; }
        [contenteditable] pre { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: .75rem 1rem; font-family: 'Courier New', monospace; font-size: 13px; color: #86efac; white-space: pre-wrap; margin: .5em 0; }
        [contenteditable] a { color: #60a5fa; text-decoration: underline; }
        [contenteditable] img { max-width: 100%; border-radius: 10px; margin: .5em 0; display: block; }
        [contenteditable] ul { list-style: disc inside; padding-left: 1.2em; }
        [contenteditable] ol { list-style: decimal inside; padding-left: 1.2em; }
        [contenteditable] hr { border: none; border-top: 1px solid #1e3a5f; margin: 1em 0; }
      `}</style>
    </div>
  );
}

/* ─── Main AdminBlogs ─── */
export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: "",
    author: "Admin",
    imageUrl: "",
    publicId: "",
  });
  const [coverFile, setCoverFile] = useState(null);
  const [coverUploading, setCoverUploading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [preview, setPreview] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const editorAPI = useRef(null);
  const coverInputRef = useRef(null);

  const { isAdmin } = useAdmin();
  const navigate = useNavigate();

  if (!isAdmin()) {
    navigate("/admin");
    return null;
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  const showToast = useCallback((type, message, duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      duration,
    );
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch(`${API}/blogs`);
      const data = await res.json();
      setBlogs(data);
    } catch {
      showToast("error", "Failed to load blogs");
    }
  };

  const handleCoverUpload = async () => {
    if (!coverFile) return;
    setCoverUploading(true);
    const infoId = Date.now();
    setToasts((prev) => [
      ...prev,
      { id: infoId, type: "info", message: "Uploading cover image…" },
    ]);
    const fd = new FormData();
    fd.append("image", coverFile);
    try {
      const res = await fetch(`${API}/upload`, { method: "POST", body: fd });
      const data = await res.json();
      setForm((f) => ({
        ...f,
        imageUrl: data.imageUrl,
        publicId: data.publicId,
      }));
      setToasts((prev) => prev.filter((t) => t.id !== infoId));
      showToast("success", "Cover image uploaded!");
    } catch {
      setToasts((prev) => prev.filter((t) => t.id !== infoId));
      showToast("error", "Cover upload failed");
    } finally {
      setCoverUploading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    const currentContent = editorAPI.current?.getHTML() || form.content;

    if (!form.imageUrl) {
      showToast("error", "Please upload a cover image first");
      return;
    }
    const stripped = currentContent.replace(/<[^>]+>/g, "").trim();
    if (!stripped) {
      showToast("error", "Content cannot be empty");
      return;
    }

    setPublishing(true);
    try {
      const res = await fetch(`${API}/blogs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, content: currentContent }),
      });
      if (!res.ok) throw new Error("Server error");

      // Reset all state cleanly
      setForm({
        title: "",
        content: "",
        author: "Admin",
        imageUrl: "",
        publicId: "",
      });
      setCoverFile(null);
      if (coverInputRef.current) coverInputRef.current.value = "";
      editorAPI.current?.reset();
      setPreview(false);

      showToast("success", "Blog published successfully!");
      fetchBlogs();
    } catch {
      showToast("error", "Failed to publish. Please try again.");
    } finally {
      setPublishing(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`${API}/blogs/${deleteTarget._id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();
      showToast("success", `"${deleteTarget.title}" deleted`);
      fetchBlogs();
    } catch {
      showToast("error", "Failed to delete blog");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 pt-20">
      <Toast toasts={toasts} />
      <DeleteModal
        blog={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-blue-400">Manage Blogs</h2>
            <p className="text-gray-600 text-sm mt-0.5">
              Rich text editor — format, link, embed images
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPreview((v) => !v)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all
              ${preview ? "bg-blue-700 border-blue-500 text-white" : "border-blue-900 text-blue-400 hover:bg-blue-950"}`}
          >
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
              <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z" />
              <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z" />
            </svg>
            {preview ? "Back to Edit" : "Preview"}
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleAdd}
          className="bg-gray-950 border border-blue-900 rounded-2xl p-6 mb-10 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              className="sm:col-span-2 bg-black border border-blue-900 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors text-lg font-semibold"
              placeholder="Blog Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              className="bg-black border border-blue-900 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Author"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
          </div>

          {/* Cover Image row */}
          <div className="flex gap-3 items-center">
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                setCoverFile(e.target.files[0]);
                setForm((f) => ({ ...f, imageUrl: "", publicId: "" }));
              }}
              className="flex-1 bg-black border border-blue-900 rounded-xl px-4 py-2.5 text-gray-500 text-sm
                file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium
                file:bg-blue-950 file:text-blue-300 hover:file:bg-blue-900 transition-colors"
            />
            <button
              type="button"
              onClick={handleCoverUpload}
              disabled={coverUploading || !coverFile || !!form.imageUrl}
              className="bg-blue-900 hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed
                px-4 py-2.5 rounded-xl text-sm font-medium transition whitespace-nowrap min-w-[120px] flex items-center justify-center gap-2"
            >
              {coverUploading ? (
                <>
                  <svg
                    className="animate-spin w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Uploading…
                </>
              ) : form.imageUrl ? (
                <span className="flex items-center gap-1.5 text-green-400">
                  <svg
                    width="14"
                    height="14"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
                  </svg>
                  Uploaded
                </span>
              ) : (
                "Upload Cover"
              )}
            </button>
            {form.imageUrl && (
              <div className="relative flex-shrink-0 group/img">
                <img
                  src={form.imageUrl}
                  alt="cover"
                  className="w-16 h-12 object-cover rounded-xl border border-blue-900"
                />
                <button
                  type="button"
                  onClick={() => {
                    setForm((f) => ({ ...f, imageUrl: "", publicId: "" }));
                    setCoverFile(null);
                    if (coverInputRef.current) coverInputRef.current.value = "";
                  }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-600 hover:bg-red-500 rounded-full text-white text-xs
                    flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity leading-none"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Editor / Preview */}
          {preview ? (
            <div
              className="min-h-64 px-6 py-5 border border-blue-900 rounded-2xl text-gray-200 leading-relaxed bg-black"
              style={{ fontFamily: "'Georgia', serif", fontSize: "15px" }}
              dangerouslySetInnerHTML={{
                __html:
                  form.content ||
                  "<p style='color:#4b5563'>Nothing to preview yet.</p>",
              }}
            />
          ) : (
            <RichEditor
              onMount={(api) => {
                editorAPI.current = api;
              }}
              onChange={(html) => setForm((f) => ({ ...f, content: html }))}
              onToast={showToast}
            />
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-1">
            <p className="text-xs">
              {form.imageUrl ? (
                <span className="text-green-500 flex items-center gap-1">
                  <svg
                    width="12"
                    height="12"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
                  </svg>
                  Cover image ready
                </span>
              ) : (
                <span className="text-yellow-600 flex items-center gap-1">
                  <svg
                    width="12"
                    height="12"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                    <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z" />
                  </svg>
                  Upload a cover image to publish
                </span>
              )}
            </p>
            <button
              type="submit"
              disabled={publishing}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 active:bg-blue-800
                disabled:opacity-60 disabled:cursor-not-allowed
                px-7 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-blue-900/30"
            >
              {publishing ? (
                <>
                  <svg
                    className="animate-spin w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Publishing…
                </>
              ) : (
                "Publish Blog"
              )}
            </button>
          </div>
        </form>

        {/* Blog list */}
        <h3 className="text-lg font-semibold text-gray-400 mb-4">
          Published Blogs{" "}
          <span className="text-gray-600 font-normal">({blogs.length})</span>
        </h3>
        <div className="space-y-3">
          {blogs.map((b) => (
            <div
              key={b._id}
              className="flex gap-4 bg-gray-950 border border-blue-900/60 rounded-2xl p-4 hover:border-blue-800 transition-colors group"
            >
              <img
                src={b.imageUrl}
                alt={b.title}
                className="w-24 h-20 object-cover rounded-xl flex-shrink-0 opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-blue-300 truncate">
                  {b.title}
                </p>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                  {b.content?.replace(/<[^>]+>/g, " ").trim()}
                </p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-gray-600 text-xs">{b.author}</span>
                  <span className="text-gray-700 text-xs">·</span>
                  <span className="text-gray-600 text-xs">
                    {new Date(b.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setDeleteTarget(b)}
                className="text-red-500/50 hover:text-red-400 self-start transition-all opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-950 rounded-lg"
                title="Delete blog"
              >
                <svg
                  width="15"
                  height="15"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
                  <path
                    fillRule="evenodd"
                    d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"
                  />
                </svg>
              </button>
            </div>
          ))}
          {blogs.length === 0 && (
            <p className="text-center text-gray-700 py-12">
              No blogs published yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
