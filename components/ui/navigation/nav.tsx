"use client";
import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";

import {
    Atom,
    Layers,
    Settings
} from "lucide-react";

import { SECTIONS } from "@/lib/nav";
import { APP_CONFIG } from "@/lib/app";
import { type Device } from "@/lib/devices";

import NavLabel from "./navLabel";
import DeviceSelector from "../device/deviceSelector";
import Separator from "../graphics/separator";

function getDevices() {
    return [
        {
            id: "a",
            name: "A",
            connected: true,
        },

        {
            id: "b",
            name: "B",
            connected: false,
        },

        {
            id: "c",
            name: "C",
            connected: true,
        },
    ];
}

export default function ComputerNav({
    children,
}: {
    children?: ReactNode;
}) {
    const DEVICES = getDevices();

    const path = usePathname();
    const [selectedId, setSelectedId] = useState<string | undefined>(DEVICES[0]?.id);

    return (
        <nav id="navbar" className={`flex h-screen w-56.25 flex-col gap-1 bg-card px-2.5 py-4`}>
            <div className={`mb-3 flex items-center justify-center gap-2 text-2xl font-bold`}>
                <Atom className={`size-8 stroke-selected`} />
                <span>{APP_CONFIG.appName}</span>
            </div>

            <DeviceSelector
                devices={DEVICES}
                selectedId={selectedId}
                onSelect={(device) => setSelectedId(device.id)}
            />

            <NavLabel
                id="allDevices"
                title="All devices"
                href="/devices"
                icon={Layers}
                active={path === "/devices"}
            />

            <Separator />

            {SECTIONS.map((item) => (
                <NavLabel
                    key={item.id}
                    id={item.id}
                    title={item.name}
                    href={item.href}
                    icon={item.icon}
                    active={path === item.href}
                />
            ))}

            <div className={`mt-auto flex flex-col gap-1`}>
                <Separator />
                <NavLabel
                    id="settings"
                    title="Settings"
                    href="/settings"
                    icon={Settings}
                    active={path === "/settings"}
                />
            </div>
        </nav>




        // <nav id="navbar" className={`flex h-screen w-56.25 flex-col gap-1 bg-card px-2.5 py-4`}>
        //     <div className={`mb-3 flex items-center justify-center gap-2 text-2xl font-bold`}>
        //             <Atom className="stroke-selected size-8" />
        //             <span className={``}>{APP_CONFIG.appName}</span>
        //     </div>
        //         <div>
        //             <DeviceSelector
        //                 devices={getDevices()}
        //                 onSelect={onDeviceSelected}
        //             />

        //             <NavLabel
        //                 id="allPrinters"
        //                 title="All printers"
        //                 href="/allPrinters"
        //                 icon={Layers} />
        //         <Separator />

        //         {SECTIONS.map((item) => (
        //             <NavLabel
        //                 id={item.id}
        //                 title={item.name}
        //                 href={item.href}
        //                 icon={item.icon}
        //                 key={item.id}
        //                 active={path === item.href}
        //             />
        //         ))}
        //         {/* <NavLabel
        //         id="all-printers"
        //         title="All printers"
        //          */}
        //     </div>

        //     <div className={`flex flex-col h-1/2 pb-2 justify-end items-center`}>
        //         <Separator />
        //         <NavLabel
        //             id="settings"
        //             title="Settings"
        //             href="/settings"
        //             icon={Settings}
        //         />
        //     </div>
        // </nav>
    )
}