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
        <Link href={href} className={`w-full px-4`}>
            <div id={id} className={`flex rounded-lg p-2 justify-start items-center font-bold text-[18px] gap-2 ${active ? "bg-selected/30" : ""}`}>
                {Icon && <Icon className="size-6" />}
                <span>{title}</span>
            </div>
        </Link>
    )
}