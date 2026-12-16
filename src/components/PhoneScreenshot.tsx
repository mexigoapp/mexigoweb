import Image from "next/image";

// An iPhone screenshot in a simple device-style frame. Screenshots in
// public/screenshots are 552x1200 (the 6.3" App Store set, scaled down).
export default function PhoneScreenshot({
  src,
  alt,
  className = "",
  eager = false,
  sizes = "(min-width: 768px) 288px, 70vw",
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`rounded-[2.75rem] bg-zinc-900 p-2.5 shadow-2xl shadow-zinc-900/25 ring-1 ring-zinc-900/10 dark:ring-white/10 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={552}
        height={1200}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="h-auto w-full rounded-[2.25rem]"
      />
    </div>
  );
}
