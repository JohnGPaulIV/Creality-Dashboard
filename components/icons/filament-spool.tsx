// components/icons/filament-spool.tsx
import { createLucideIcon } from "lucide-react";

export const FilamentSpool = createLucideIcon("FilamentSpool", [
    ["ellipse", { cx: 12, cy: 5, rx: 9, ry: 3, key: "top-rim" }],
    ["ellipse", { cx: 12, cy: 5, rx: 3, ry: 1, key: "hub" }],
    ["path", { d: "M5 7v8m14-8v8", key: "sides" }],
    ["path", { d: "M5 10c3 3 11 3 14 0", key: "upper-wrap" }],
    ["path", { d: "M5 13c3 3 11 3 14 0", key: "lower-wrap" }],
    [
        "path",
        {
            d: "M5 15c-1.3.5-2 1.2-2 2v2c0 1.7 4 3 9 3s9-1.3 9-3v-2c0-.8-.7-1.5-2-2M3 17c0 1.7 4 3 9 3s9-1.3 9-3",
            key: "bottom-rim",
        },
    ],
]);