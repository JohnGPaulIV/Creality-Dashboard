import { FilamentSpool } from "@/components/icons/filament-spool";
import {
    Sparkle,
    Network,
    Cpu,
    Grid2X2,
    SlidersHorizontal,
    Files,
    Clock,
    SquareChevronRight,
    Thermometer,
    ChartNoAxesCombined,
    Home,
    FileText,
    ActivityIcon,
} from "lucide-react";
import { Activity } from "react";

// export const SECTIONS = [
//     {
//         id: "overview",
//         name: "Overview",
//         icon: Sparkle,
//     },

//     {
//         id: "devices",
//         name: "Devices",
//         icon: Network
//     },

//     {
//         id: "plate",
//         name: "Plate",
//         icon: Cpu,
//     },

//     {
//         id: "bedMesh",
//         name: "Bed mesh",
//         icon: Grid2X2,
//     },

//     {
//         id: "fullControl",
//         name: "Full control",
//         icon: SlidersHorizontal,
//     },

//     {
//         id: "files",
//         name: "Files",
//         icon: Files,
//     },

//     {
//         id: "history",
//         name: "History",
//         icon: Clock,
//     },

//     {
//         id: "gcode",
//         name: "G-code console",
//         icon: SquareChevronRight,
//     },

//     {
//         id: "temperatures",
//         name: "Temperatures",
//         icon: Thermometer,
//     },

//     {
//         id: "rawData",
//         name: "Raw data",
//         icon: ChartNoAxesCombined,
//     },
// ] as const;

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

    // {
    //     id: "devices",
    //     name: "Devices",
    //     href: "/devices",
    //     icon: Network
    // },

    // {
    //     id: "plate",
    //     name: "Plate",
    //     href: "/plate",
    //     icon: Cpu,
    // },

    // {
    //     id: "bedMesh",
    //     name: "Bed mesh",
    //     href: "/bedMesh",
    //     icon: Grid2X2,
    // },

    // {
    //     id: "files",
    //     name: "Files",
    //     href: "/files",
    //     icon: Files,
    // },

    // {
    //     id: "history",
    //     name: "History",
    //     href: "/history",
    //     icon: Clock,
    // },

    // {
    //     id: "gcode",
    //     name: "G-code console",
    //     href: "/gcode",
    //     icon: SquareChevronRight,
    // },

    // {
    //     id: "temperatures",
    //     name: "Temperatures",
    //     href: "/temperatures",
    //     icon: Thermometer,
    // },

    // {
    //     id: "rawData",
    //     name: "Raw data",
    //     href: "/rawData",
    //     icon: ChartNoAxesCombined,
    // },
] as const;

