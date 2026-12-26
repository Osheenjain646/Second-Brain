import { useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios, { AxiosError } from "axios";
import "../Components/mainpage.css";
import Navbar from "./Navbar";
import axiosInstance from "../api/axiosInstance";
import { FiPlus, FiX, FiUploadCloud, FiFile } from "react-icons/fi";

const CONTENT_TYPES = [
  { value: "youtube", label: "YouTube" },
  { value: "twitter", label: "Twitter / X" },
  { value: "video", label: "Video" },
  { value: "audio", label: "Audio" },
  { value: "pdf", label: "PDF" },
  { value: "text", label: "Note / Text" },
  { value: "article", label: "Article" },
  { value: "website", label: "Website" },
  { value: "image", label: "Image" },
];

const UPLOAD_ACCEPT_BY_TYPE: Record<string, string> = {
  pdf: ".pdf,application/pdf",
  audio: "audio/*",
  video: "video/*",
  image: "image/*",
  text: ".txt,.md,.doc,.docx,text/plain",
};

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });

const Createpage = () => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [link, setLink] = useState<string>("");
  const [type, setType] = useState<string>("youtube");
  const [tag, setTag] = useState<string>("");
  const [tags, setTags] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    setErrorMsg("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg("File size must be 25 MB or less.");
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  }

  function clearSelectedFile() {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      let fileData = "";
      let fileName = "";
      let fileMimeType = "";

      if (selectedFile) {
        fileData = await readFileAsDataUrl(selectedFile);
        fileName = selectedFile.name;
        fileMimeType = selectedFile.type;
      }

      const payload = {
        title: title.trim(),
        link: link.trim(),
        type,
        tags,
        description: description.trim(),
        fileData,
        fileName,
        fileMimeType,
      };

      const response = await axiosInstance.post("/api/v1/create", payload, {
        headers: {
          authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.data) {
        navigate("/home");
      }
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const message =
        axiosError.response?.data?.message ||
        (axios.isAxiosError(error) ? error.message : "Unable to save content");
      setErrorMsg(message);
    } finally {
      setSubmitting(false);
    }
  }

  function HandleAddtag() {
    const cleaned = tag.trim().replace(/^#/, "");
    if (cleaned && !tags.includes(cleaned)) {
      setTags([...tags, cleaned]);
      setTag("");
    }
  }

  function handleTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      HandleAddtag();
    }
  }

  function HandleRemovetag(tagToremove: string) {
    setTags(tags.filter((e) => e !== tagToremove));
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar />

      <main className="flex-1 flex justify-center items-start px-4 py-10">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl bg-white dark:bg-[#131926] border border-slate-200/80 dark:border-white/10 rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-1 border-b border-slate-100 dark:border-white/10 pb-4">
            <h1 className="text-2xl font-bold tracking-tight">Save to Second Brain</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Add a link, upload a file, or jot down notes—everything is flexible.
            </p>
          </div>

          {errorMsg && (
            <div className="px-3.5 py-2.5 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-400 text-sm">
              {errorMsg}
            </div>
          )}

          {/* Type Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Content Type
            </label>
            <div className="flex flex-wrap gap-2">
              {CONTENT_TYPES.map((item) => {
                const selected = type === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setType(item.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      selected
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-white/5 dark:text-slate-300 dark:border-white/10 dark:hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="title" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Title
            </label>
            <input
              required
              type="text"
              id="title"
              placeholder="e.g. System Design Notes, Lecture Recording, or React Docs"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-11 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Optional Link */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="link" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Link / URL
              </label>
              <span className="text-xs text-slate-400">Optional</span>
            </div>
            <input
              type="text"
              id="link"
              placeholder="https://youtu.be/... or leave blank if uploading a file / writing a note"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="h-11 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Optional File Upload */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Upload File
              </label>
              <span className="text-xs text-slate-400">Optional (PDF, Audio, Video, Image, Text — max 25 MB)</span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept={UPLOAD_ACCEPT_BY_TYPE[type] || "*/*"}
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
            />

            {selectedFile ? (
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-500/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FiFile className="text-indigo-600 dark:text-indigo-400 flex-shrink-0" size={18} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{selectedFile.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatBytes(selectedFile.size)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearSelectedFile}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
                  aria-label="Remove file"
                >
                  <FiX size={16} />
                </button>
              </div>
            ) : (
              <label
                htmlFor="file-upload"
                className="flex items-center justify-center gap-2.5 px-4 py-4 rounded-xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-[#0B0F19]/40 hover:border-indigo-400 dark:hover:border-indigo-500/50 hover:bg-indigo-50/40 dark:hover:bg-indigo-500/5 transition-colors cursor-pointer text-sm text-slate-600 dark:text-slate-300"
              >
                <FiUploadCloud size={18} className="text-indigo-500" />
                <span>Choose a file to upload from your device</span>
              </label>
            )}
          </div>

          {/* Description / Notes */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Description / Notes
            </label>
            <textarea
              required
              rows={4}
              id="description"
              placeholder="Write your notes, key takeaways, or summary here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="p-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
            />
          </div>

          {/* Tags */}
          <div className="flex flex-col gap-2">
            <label htmlFor="tag" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Tags
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                id="tag"
                placeholder="Type a tag and press Enter..."
                className="flex-1 h-10 px-3.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0B0F19]/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                onKeyDown={handleTagKeyDown}
              />
              <button
                type="button"
                onClick={HandleAddtag}
                className="inline-flex items-center gap-1 h-10 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors cursor-pointer"
              >
                <FiPlus size={16} />
                <span>Add</span>
              </button>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-500/30 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    <span>#{t}</span>
                    <button
                      type="button"
                      onClick={() => HandleRemovetag(t)}
                      aria-label={`Remove tag ${t}`}
                      className="text-indigo-500 hover:text-red-500 cursor-pointer"
                    >
                      <FiX size={13} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-white/10">
            <Link
              to="/home"
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition-all cursor-pointer"
            >
              {submitting ? "Saving..." : "Save to Brain"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Createpage;
