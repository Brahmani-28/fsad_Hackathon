"use client";

import { Link as LinkIcon, Check } from "lucide-react";
import { useState } from "react";

export default function ShareSurveyButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);

  const copyLink = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent accidental navigation if nested
    const url = `${window.location.origin}/survey/${slug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={copyLink} 
      title="Copy Public Survey Link" 
      className="p-2 text-white/50 hover:text-indigo hover:bg-white/5 rounded-lg transition-all flex items-center justify-center relative group"
    >
      {copied ? (
        <Check className="w-4 h-4 text-emerald-400" />
      ) : (
        <LinkIcon className="w-4 h-4" />
      )}
      
      {/* Tooltip */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md text-xs text-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {copied ? "Link Copied!" : "Copy Survey Link"}
      </div>
    </button>
  );
}
