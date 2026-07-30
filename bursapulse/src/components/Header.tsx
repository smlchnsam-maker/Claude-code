import Link from "next/link";
import { Search, Bookmark, Bell, User } from "lucide-react";

const navItems = [
  { href: "/reports", label: "Reports", labelLocal: "报告" },
  { href: "/companies", label: "Companies", labelLocal: "公司" },
  { href: "/industries", label: "Industries", labelLocal: "行业" },
];

export default function Header() {
  return (
    <header className="border-b border-border bg-background sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-serif text-2xl font-medium tracking-tight">
            Bursa<span className="text-accent">Pulse</span>
          </span>
          <span className="hidden sm:inline text-xs text-muted uppercase tracking-wide">
            Malaysia
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
            >
              {item.label}
              <span className="ml-1 text-muted">{item.labelLocal}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-foreground/70">
          <Search size={18} className="hover:text-accent transition-colors cursor-pointer" />
          <Bookmark size={18} className="hover:text-accent transition-colors cursor-pointer" />
          <Bell size={18} className="hover:text-accent transition-colors cursor-pointer" />
          <span className="w-px h-5 bg-border" />
          <User size={18} className="hover:text-accent transition-colors cursor-pointer" />
        </div>
      </div>

      <nav className="md:hidden flex items-center gap-5 px-4 pb-3 -mt-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm font-medium text-foreground/80"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
