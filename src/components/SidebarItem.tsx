'use client';

import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarItemProps {
  href: string;
  label: string;
  icon?: LucideIcon;
}

function SidebarItem({ href, label, icon }: SidebarItemProps) {
  const pathname = usePathname();
  const Icon = icon;

  return (
    <Link
      href={href}
      className={`
        flex items-center
        px-4 py-2 min-w-full text-left rounded-lg
        relative isolate overflow-hidden transition-colors duration-300

        before:absolute before:inset-0
        before:-z-10
        before:origin-left
        before:rounded-lg
        before:transition-all
        before:duration-200
        before:ease-linear

        ${pathname === href
          ? ` before:bg-brand-primary
              before:scale-x-100
              before:opacity-100
              
              text-ink-on-brand
            `
          : ` before:bg-brand-hover
              before:scale-x-0
              before:opacity-0
              hover:before:scale-x-100
              hover:before:opacity-100

              text-ink-primary
              hover:text-ink-on-brand
            `
        }
      `}
    >
      {Icon && <Icon className="mr-2 transition-colors duration-300" />}
      {label}
    </Link>
  )
}

export default SidebarItem;