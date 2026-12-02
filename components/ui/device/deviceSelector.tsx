"use client";
import { ChevronDown, Printer3D } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

import { Device } from "@/lib/devices";

import DeviceSelectorItem from "./deviceSelectorItem";
import ConnectionStatus from "./connectionStatus";

export default function DeviceSelector({
    devices,
    selectedId,
    onSelect,
}: {
    devices: Device[];
    selectedId?: string;
    onSelect: (device: Device) => void;
}) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    const reactId = useId();
    const anchorName = `--device-select-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const listId = `${anchorName}-list`;

    const selected = devices.find((d) => d.id === selectedId);

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
        };

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };

        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    function handleSelect(device: Device) {
        onSelect(device);
        setOpen(false);
    }


    return (
        <div ref={rootRef} className={`w-full`}>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={open}
                aria-controls={listId}
                style={{ anchorName } as CSSProperties}
                className={`flex w-full items-center gap-3 rounded-lg border border-border bg-panel px-3 py-2 text-left`}
            >
                <Printer3D className={`size-8 shrink-0`} />

                <div className={`flex min-w-0 flex-1 flex-col`}>
                    <span className={`truncate text-base font-bold`}>
                        {selected?.name ?? "Select a device"}
                    </span>
                    {selected && <ConnectionStatus connected={selected.connected} />}
                </div>

                <ChevronDown
                    className={`size-5 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
            </button>

            <div
                id={listId}
                style={{ positionAnchor: anchorName } as CSSProperties}
                className={`fixed z-50 [position-area:bottom_center] mt-1 grid w-[calc(100%-4px)] rounded-sm
                    border border-border bg-background shadow-xl transition-[grid-template-rows,visibility]
                    duration-200 ease-in-out ${open ? "visible grid-rows-1" : "invisible grid-rows-0"
                    }`}
            >
                <ul className={`max-h-100 overflow-y-auto overflow-x-hidden`}>
                    {devices.map((device) => (
                        <DeviceSelectorItem
                            key={device.id}
                            device={device}
                            selected={device.id === selectedId}
                            onSelect={() => handleSelect(device)}
                        />
                    ))}
                </ul>
            </div>
        </div>
    );
}