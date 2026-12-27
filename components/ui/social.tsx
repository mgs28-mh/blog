"use client";

import { useState } from "react";
import { Link2 } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

interface SocialShareButtonsProps {
  url: string;
  title: string;
}

const itemClass =
  "inline-flex size-11 items-center justify-center rounded-md border border-edge text-ink hover:border-accent hover:text-accent transition-colors";

const COPY_MESSAGES = {
  idle: "",
  copied: "Tautan tersalin",
  failed: "Gagal menyalin, salin dari bilah alamat",
};

export default function SocialShareButtons({
  url,
  title,
}: SocialShareButtonsProps) {
  const [copyState, setCopyState] = useState<keyof typeof COPY_MESSAGES>("idle");

  const encodedUrl = encodeURIComponent(url);
  const links = [
    {
      label: "Bagikan ke X",
      href: `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodedUrl}`,
      Icon: FaXTwitter,
    },
    {
      label: "Bagikan ke Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Icon: FaFacebookF,
    },
    {
      label: "Bagikan ke LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      Icon: FaLinkedinIn,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 3000);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={itemClass}
        >
          <Icon aria-hidden="true" className="size-4" />
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        aria-label="Salin tautan"
        className={itemClass}
      >
        <Link2 aria-hidden="true" className="size-5" />
      </button>
      <span
        role="status"
        className="text-sm text-muted"
      >
        {COPY_MESSAGES[copyState]}
      </span>
    </div>
  );
}
