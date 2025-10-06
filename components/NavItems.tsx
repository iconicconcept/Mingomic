"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Companions", href: "/companions" },
  { label: "My Journey", href: "/my-journey" },
];

const NavItems = () => {
  const pathname = usePathname();

  return (
    <nav className="flex items-center flex-col md:flex-row gap-2">
      {navItems.map(({ label, href }) => (
        <Link
          href={href}
          key={label}
          className={cn(
            pathname === href && "text-green-700 font-semibold underline"
          )}
        >
            <h2 className="hover:border w-full md:w-max hover:border-green-600 px-3 py-1 rounded-[10px]">{label}</h2>
        </Link>
      ))}
    </nav>
  );
};

export default NavItems;
