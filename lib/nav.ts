import { FilamentSpool } from "@/components/icons/filament-spool";
import {
    SlidersHorizontal,
    Home,
    FileText,
    ActivityIcon,
    Sparkles,
} from "lucide-react";


export const SECTIONS = [
    {
        id: "overview",
        name: "Overview",
        href: "/overview",
        icon: Home,
    },

    {
        id: "jobs",
        name: "Jobs",
        href: "/jobs",
        icon: FileText,
    },

    {
        id: "filament",
        name: "Filament",
        href: "/filament",
        icon: FilamentSpool,
    },

    {
        id: "control",
        name: "Control",
        href: "/control",
        icon: SlidersHorizontal,
    },

    {
        id: "diagnostics",
        name: "Diagnostics",
        href: "/diagnostics",
        icon: ActivityIcon,
    },

    {
        id: "printerAI",
        name: "Assistant",
        href: "/assistant",
        icon: Sparkles,
    },
] as const;

