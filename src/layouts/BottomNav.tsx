"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { tabs } from "@/routes/paths";
export default function BottomNav() {
  const path = usePathname();
  return (
    <nav aria-label="주 메뉴">
      {tabs.map(([href, label, Icon]) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : undefined}
        >
          <Icon size={24} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
