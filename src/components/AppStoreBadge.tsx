import Image from "next/image";
import { APP_STORE_URL } from "@/data/site";

// Apple's official badge (developer.apple.com/app-store/marketing/guidelines).
// Don't recolor, crop or restyle it; keep it at least 40px tall on screen.
export default function AppStoreBadge({
  className = "h-12 w-auto",
}: {
  className?: string;
}) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-lg transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire-brick"
    >
      <Image
        src="/app-store-badge.svg"
        alt="Download MexiGo on the App Store"
        width={120}
        height={40}
        className={className}
        unoptimized
      />
    </a>
  );
}
