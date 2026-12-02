import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";


export default function Section({
    title,
    action,
    children,
}: {
    title: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    return (
        <div className={`flex min-h-full flex-col gap-4 p-6`}>
            <header className={`flex items-center justify-between gap-4`}>
                <h1 className={`text-3xl font-bold`}>{title}</h1>
                {action}
            </header>
            {children}
        </div>
    );
}

export function SectionAction({
    icon: Icon,
    label,
    href,
}: {
    icon?: LucideIcon | null;
    label: string;
    href: string;
}) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-secondary
                transition-colors hover:bg-selected/10 hover:text-primary`}
        >
            {Icon && <Icon className={`size-6 shrink-0`} />}
            <span className={`text-lg`}>{label}</span>
        </Link>
    );
}