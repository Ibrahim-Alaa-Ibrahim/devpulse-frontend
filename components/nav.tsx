import Link from "next/link";

const links = [
  { href: "/endpoints", label: "Webhooks" },
  { href: "/monitors", label: "Monitors" },
];

export default function Nav() {
  return (
    <nav className="flex items-center gap-6 border-b border-slate-800 bg-slate-950 px-8 py-3 text-slate-100">
      <Link href="/" className="text-lg font-bold text-blue-400">
        DevPulse
      </Link>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm text-slate-300 hover:text-white"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
