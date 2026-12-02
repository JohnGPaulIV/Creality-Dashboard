"use client";
import { ReactNode } from "react";
import { usePathname } from "next/navigation";

import {
    Atom,
    Layers,
    Settings
} from "lucide-react";

import { SECTIONS } from "@/lib/nav";
import { APP_CONFIG } from "@/lib/app";
import NavLabel from "./navLabel";
import DeviceSelector from "../device/deviceSelector";
import Separator from "../graphics/separator";
import { Device } from "@/lib/devices";
import { connect } from "http2";

export default function ComputerNav({
    children,
}: {
    children?: ReactNode;
}) {
    const path = usePathname();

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

    function onDeviceSelected() {
        return;
    }

    return (
        <div id="navbar" className={`h-screen w-56.25 bg-card [anchor-name:--navigation-bar]`}>
            <div className={`h-1/2 grid grid-cols-1 place-items-center gap-4`}>
                <div className={`flex justify-around items-center gap-2 text-2xl font-bold m-2 mb-4`}>
                    <Atom className="stroke-selected size-8" />
                    <span className={``}>{APP_CONFIG.appName}</span>
                </div>
                <div>
                    <DeviceSelector
                        devices={getDevices()}
                        onSelect={onDeviceSelected}
                    />

                    <NavLabel
                        id="allPrinters"
                        title="All printers"
                        href="/allPrinters"
                        icon={Layers} />
                </div>
                <Separator />

                {SECTIONS.map((item) => (
                    <NavLabel
                        id={item.id}
                        title={item.name}
                        href={item.href}
                        icon={item.icon}
                        key={item.id}
                        active={path === item.href}
                    />
                ))}
                {/* <NavLabel
                id="all-printers"
                title="All printers"
                 */}
            </div>

            <div className={`flex flex-col h-1/2 pb-2 justify-end items-center`}>
                <Separator />
                <NavLabel
                    id="settings"
                    title="Settings"
                    href="/settings"
                    icon={Settings}
                />
            </div>
        </div>
    )
}