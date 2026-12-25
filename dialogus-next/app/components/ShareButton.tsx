"use client";

import { useState, useEffect } from "react";
import { Share2, Link as LinkIcon, Twitter, Linkedin, Facebook, X, Check } from "lucide-react";

interface ShareButtonProps {
  title: string;
  text: string;
  url?: string;
}

export default function ShareButton({ title, text, url }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState(url || "");
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    if (!url && typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
  }, [url]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url: shareUrl,
        });
      } catch (error) {
        if ((error as Error)?.name !== "AbortError") {
          setIsOpen((prev) => !prev);
        }
      }
    } else {
      setIsOpen((prev) => !prev);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const socialLinks = [
    {
      name: "X (Twitter)",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
  ];

  return (
    <div className="relative inline-block text-left">
      <button
        type="button"
        onClick={handleShare}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-full transition-colors duration-200 font-semibold text-sm shadow-sm cursor-pointer"
        aria-label="Share this post"
      >
        <Share2 className="w-4 h-4" aria-hidden="true" />
        <span>Share</span>
      </button>

      {/* Fallback Dropdown for Desktop/Non-native share */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div
            role="menu"
            aria-label="Share options"
            className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-zinc-200 shadow-xl z-50 p-2 origin-top-right"
          >
            <div className="flex justify-between items-center px-3 py-2 border-b border-zinc-100 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Share via
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close share menu"
                className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-1">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  role="menuitem"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 transition-colors text-sm font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <link.icon className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                  <span>{link.name}</span>
                </a>
              ))}

              <button
                type="button"
                role="menuitem"
                onClick={copyToClipboard}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-700 hover:bg-fuchsia-50 hover:text-fuchsia-700 transition-colors text-sm font-medium cursor-pointer"
              >
                {showCopied ? (
                  <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <LinkIcon className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                )}
                <span>{showCopied ? "Link copied!" : "Copy Link"}</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
