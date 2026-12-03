"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, Copy, ExternalLink, MessageCircle } from "lucide-react";

const emptySubscribe = () => () => {};

function useOrigin() {
  return useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => ""
  );
}

export default function SharePage() {
  const [guestName, setGuestName] = useState("Alaudeen & 8 Tharkoorihal");
  const [copied, setCopied] = useState(false);
  const origin = useOrigin();

  const trimmed = guestName.trim();
  const relativePath = trimmed
    ? `/?${new URLSearchParams({ guest: trimmed }).toString()}`
    : "/";
  const shareUrl = origin ? `${origin}${relativePath}` : relativePath;

  const whatsappText = trimmed
    ? `Assalamu Alaikum ${trimmed},\n\nYou are warmly invited to the Waleema ceremony of Yazar & Aaysha.\n\nView your invitation:\n${shareUrl}`
    : `Assalamu Alaikum,\n\nYou are warmly invited to the Waleema ceremony of Yazar & Aaysha.\n\nView your invitation:\n${shareUrl}`;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-[calc(100%-40px)] max-w-160 flex-col justify-center py-12 text-[#26372d]">
      <div className="border border-[#deddd2] bg-[#fffdf8] p-8 max-[620px]:p-6">
        <p className="m-0 flex items-center justify-center gap-3 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#697356] [&>span]:h-px [&>span]:w-5.5 [&>span]:bg-[#a68c5a]">
          <span /> Guest Invite Link Generator <span />
        </p>

        <h1 className="mt-4 mb-2 text-center font-[Georgia,'Times_New_Roman',serif] text-3xl font-normal tracking-[-0.02em] text-[#26372d]">
          Personalize &amp; Share
        </h1>
        <p className="m-0 text-center font-[Georgia,'Times_New_Roman',serif] text-sm italic text-[#7a7d70]">
          Enter a guest or family name to create a personalized invitation link.
        </p>

        <div className="mt-8">
          <label
            htmlFor="guest-name"
            className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#697356]"
          >
            Guest Name
          </label>
          <input
            id="guest-name"
            type="text"
            value={guestName}
            onChange={(e) => {
              setGuestName(e.target.value);
              if (copied) setCopied(false);
            }}
            placeholder="e.g. Alaudeen & 8 Tharkoorihal"
            className="mt-2 w-full border border-[#c9c8bb] bg-white px-4 py-3 font-[Georgia,'Times_New_Roman',serif] text-base text-[#26372d] outline-none transition-colors focus:border-[#26372d]"
          />
        </div>

        <div className="mt-6 border border-[#deddd2] bg-[#f7f5ef] p-4">
          <p className="m-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#697356]">
            Preview on Card
          </p>
          <p className="mt-2 mb-0 font-serif text-2xl italic text-green-950">
            {trimmed || "Dear Guest & Family"}
          </p>
        </div>

        <div className="mt-6">
          <p className="m-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#697356]">
            Shareable Link
          </p>
          <div className="mt-2 flex items-center gap-2 border border-[#deddd2] bg-white px-3.5 py-2.5">
            <code className="min-w-0 flex-1 truncate text-xs text-[#26372d]">
              {shareUrl}
            </code>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-[#26372d] bg-[#26372d] px-4 text-[11px] uppercase tracking-[0.12em] text-[#f7f5ef] transition-colors hover:bg-[#1b2720]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#dfc997]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#dfc997]" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#c9c8bb] px-4 text-[11px] uppercase tracking-[0.12em] text-[#26372d] no-underline transition-colors hover:border-[#26372d] hover:bg-[#26372d] hover:text-[#f7f5ef]"
          >
            <MessageCircle className="h-4 w-4 text-[#a68c5a]" />
            <span>WhatsApp</span>
          </a>

          <Link
            href={relativePath}
            target="_blank"
            className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#c9c8bb] px-4 text-[11px] uppercase tracking-[0.12em] text-[#26372d] no-underline transition-colors hover:border-[#26372d] hover:bg-[#26372d] hover:text-[#f7f5ef]"
          >
            <ExternalLink className="h-4 w-4 text-[#a68c5a]" />
            <span>Preview</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
