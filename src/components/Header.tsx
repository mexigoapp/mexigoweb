import Image from "next/image";
import Link from "next/link";
import { APP_STORE_URL } from "@/data/site";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/85 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-fire-brick"
        >
          <Image
            src="/app-icon.png"
            alt=""
            width={36}
            height={36}
            className="rounded-[0.6rem] ring-1 ring-zinc-900/5"
          />
          MexiGo
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-fire-brick"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-fire-brick px-4 py-2 font-semibold text-white transition-opacity hover:opacity-90 sm:inline-block"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
