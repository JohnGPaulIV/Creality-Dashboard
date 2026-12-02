import Link from "next/link";

import { LucideIcon } from "lucide-react";

export default function NavLabel({
    id,
    title,
    href,
    active,
    icon: Icon,
}: {
    id?: string;
    title: string;
    href: string;
    active?: boolean;
    icon: LucideIcon | null;
}) {
    return (
        <Link
            id={id}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-lg font-bold transition-colors ${active ? "bg-selected/30" : "hover:bg-selected/10"
                }`}
        >
            {Icon && <Icon className={`size-6 shrink-0`} />}
            <span className={`truncate`}>{title}</span>
        </Link>
    )
}