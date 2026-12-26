import { useGSAP } from "@gsap/react";
import type { IData } from "../Components/Mainpage";
import { IoIosTrash } from "react-icons/io";
import {
  FiExternalLink,
  FiYoutube,
  FiTwitter,
  FiVideo,
  FiFileText,
  FiImage,
  FiGlobe,
  FiMusic,
  FiBookmark,
  FiFile,
} from "react-icons/fi";
import "./card.css";
import gsap from "gsap";
import Notes from "../assets/notes-record-stationery-svgrepo-com.svg";
import { AxiosError } from "axios";
import { useRef, useEffect } from "react";
import axiosInstance, { apiBase } from "../api/axiosInstance.ts";

interface ICard extends IData {
  bgcolor?: "black" | "red";
  textcolor?: "white";
  getCard?: () => void;
}

const TYPE_STYLES: Record<
  string,
  { accent: string; badge: string; label: string }
> = {
  youtube: {
    accent: "bg-red-500",
    badge: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/15 dark:text-red-300 dark:border-red-500/30",
    label: "YouTube",
  },
  twitter: {
    accent: "bg-sky-500",
    badge: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30",
    label: "Twitter",
  },
  video: {
    accent: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
    label: "Video",
  },
  pdf: {
    accent: "bg-amber-500",
    badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30",
    label: "PDF",
  },
  article: {
    accent: "bg-indigo-500",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30",
    label: "Article",
  },
  website: {
    accent: "bg-violet-500",
    badge: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30",
    label: "Website",
  },
  image: {
    accent: "bg-pink-500",
    badge: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-500/15 dark:text-pink-300 dark:border-pink-500/30",
    label: "Image",
  },
  audio: {
    accent: "bg-teal-500",
    badge: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30",
    label: "Audio",
  },
  text: {
    accent: "bg-slate-500",
    badge: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-white/10 dark:text-slate-300 dark:border-white/20",
    label: "Note",
  },
};

const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "youtube":
      return <FiYoutube size={13} />;
    case "twitter":
      return <FiTwitter size={13} />;
    case "video":
      return <FiVideo size={13} />;
    case "pdf":
    case "article":
    case "text":
      return <FiFileText size={13} />;
    case "image":
      return <FiImage size={13} />;
    case "audio":
      return <FiMusic size={13} />;
    case "website":
      return <FiGlobe size={13} />;
    default:
      return <FiBookmark size={13} />;
  }
};

const Card = ({
  title,
  link = "",
  fileUrl = "",
  fileName = "",
  tags,
  type,
  _id,
  description,
  getCard,
}: ICard) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 20 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
    );
  }, []);

  useEffect(() => {
    if (window.twttr && window.twttr.widgets) {
      window.twttr.widgets.load();
    }
  }, [link]);

  const parseYouTubeStartSeconds = (value: string | null): number | null => {
    if (!value) return null;
    if (/^\d+$/.test(value)) return parseInt(value, 10);

    const match = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
    if (!match) return null;

    const hours = parseInt(match[1] || "0", 10);
    const minutes = parseInt(match[2] || "0", 10);
    const seconds = parseInt(match[3] || "0", 10);
    const total = hours * 3600 + minutes * 60 + seconds;
    return total > 0 ? total : null;
  };

  const getYouTubeEmbedUrl = (rawLink: string): string | null => {
    if (!rawLink.trim()) return null;
    try {
      const normalized = /^https?:\/\//i.test(rawLink.trim())
        ? rawLink.trim()
        : `https://${rawLink.trim()}`;
      const url = new URL(normalized);
      const host = url.hostname.replace(/^www\./, "").toLowerCase();

      let videoId: string | null = null;

      if (host === "youtu.be") {
        videoId = url.pathname.split("/").filter(Boolean)[0] || null;
      } else if (
        host === "youtube.com" ||
        host === "m.youtube.com" ||
        host === "music.youtube.com" ||
        host === "youtube-nocookie.com"
      ) {
        videoId = url.searchParams.get("v");
        if (!videoId) {
          const segments = url.pathname.split("/").filter(Boolean);
          if (
            segments.length >= 2 &&
            ["embed", "shorts", "live", "v"].includes(segments[0])
          ) {
            videoId = segments[1];
          }
        }
      }

      if (!videoId) return null;

      const startSeconds = parseYouTubeStartSeconds(
        url.searchParams.get("t") || url.searchParams.get("start")
      );

      const embedUrl = new URL(`https://www.youtube.com/embed/${videoId}`);
      if (startSeconds !== null) {
        embedUrl.searchParams.set("start", String(startSeconds));
      }
      return embedUrl.toString();
    } catch {
      return null;
    }
  };

  const resolvedFileUrl = fileUrl
    ? fileUrl.startsWith("http")
      ? fileUrl
      : `${apiBase}${fileUrl}`
    : "";
  const mediaSource = resolvedFileUrl || link;
  const youtubeEmbedUrl = getYouTubeEmbedUrl(link);
  const normalizedType = type.toLowerCase();
  const style = TYPE_STYLES[normalizedType] || {
    accent: "bg-indigo-500",
    badge: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-white/10 dark:text-slate-300 dark:border-white/20",
    label: type,
  };

  async function handleDeleteCard(id: string) {
    try {
      const response = await axiosInstance.delete(
        `/api/v1/delete_content/${id}`,
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data && getCard) {
        getCard();
      }
    } catch (error) {
      const err = error as AxiosError<{ type: string }>;
      console.error(err.response?.data || err.message);
    }
  }

  return (
    <div
      ref={cardRef}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-[#131926] border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Top Type Accent Bar */}
      <div className={`h-1 w-full ${style.accent}`} />

      <div className="flex flex-col gap-3.5 p-5 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-2 min-w-0">
            <span
              className={`inline-flex items-center gap-1.5 self-start px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${style.badge}`}
            >
              {getTypeIcon(normalizedType)}
              <span>{style.label}</span>
            </span>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-snug break-words">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleDeleteCard(_id)}
            title="Delete item"
            aria-label="Delete item"
            className="flex-shrink-0 p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <IoIosTrash size={18} />
          </button>
        </div>

        {/* Media Embed */}
        {normalizedType === "twitter" && link ? (
          <div className="w-full overflow-hidden rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 max-h-56">
            <blockquote
              className="twitter-tweet w-full"
              style={{ margin: 0, padding: 0 }}
            >
              <a href={link}></a>
            </blockquote>
          </div>
        ) : (normalizedType === "youtube" || normalizedType === "video") &&
          youtubeEmbedUrl ? (
          <div className="w-full overflow-hidden rounded-xl bg-black border border-slate-200/60 dark:border-white/10">
            <div className="relative w-full aspect-video">
              <iframe
                src={youtubeEmbedUrl}
                title={title || "YouTube video player"}
                className="absolute top-0 left-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        ) : normalizedType === "video" && mediaSource ? (
          <div className="w-full overflow-hidden rounded-xl bg-black border border-slate-200/60 dark:border-white/10">
            <video src={mediaSource} controls className="w-full aspect-video" />
          </div>
        ) : normalizedType === "audio" && mediaSource ? (
          <div className="w-full rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3">
            <audio src={mediaSource} controls className="w-full" />
          </div>
        ) : normalizedType === "image" && mediaSource ? (
          <div className="w-full overflow-hidden rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
            <img
              src={mediaSource}
              alt={title}
              className="w-full max-h-56 object-cover"
            />
          </div>
        ) : normalizedType === "pdf" && mediaSource ? (
          <a
            href={mediaSource}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 hover:bg-amber-100/70 dark:hover:bg-amber-500/20 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <FiFileText size={18} className="flex-shrink-0" />
              <span className="text-sm font-medium truncate">
                {fileName || "Open PDF Document"}
              </span>
            </div>
            <FiExternalLink size={15} className="flex-shrink-0" />
          </a>
        ) : normalizedType !== "text" ? (
          <div className="w-full rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 py-5 flex items-center justify-center">
            <img
              src={Notes}
              alt="Saved resource"
              className="h-24 w-24 object-contain opacity-90"
            />
          </div>
        ) : null}

        {/* Description */}
        {description && (
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 whitespace-pre-line">
            {description}
          </p>
        )}

        {/* Uploaded File Attachment (when non-media or paired with a link) */}
        {resolvedFileUrl &&
          normalizedType !== "video" &&
          normalizedType !== "audio" &&
          normalizedType !== "image" &&
          normalizedType !== "pdf" && (
            <a
              href={resolvedFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors truncate"
            >
              <FiFile size={14} className="flex-shrink-0 text-indigo-500" />
              <span className="truncate">{fileName || "Open attached file"}</span>
            </a>
          )}

        {/* External Link */}
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline truncate"
            title={link}
          >
            <FiExternalLink size={13} className="flex-shrink-0" />
            <span className="truncate">{link}</span>
          </a>
        )}

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-slate-100 dark:border-white/10">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 text-xs font-medium px-2.5 py-0.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
