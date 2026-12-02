"use client";
import { ChevronDown, Printer3D } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Device } from "@/lib/devices";
import DeviceSelectorItem from "./deviceSelectorItem";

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
        <div ref={rootRef} className={`w-full px-2.5`}>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={open}
                aria-controls={listId}
                style={{ anchorName } as CSSProperties}
                className={`flex w-full items-center gap-4 rounded-lg border border-border bg-panel px-4 py-2 text-left`}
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
                className={`fixed [position-area:bottom_center] mt-1 grid w-[calc(100%-4px)] rounded-sm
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
                            onSelect={() => handleSelect}
                        />
                    ))}
                </ul>
            </div>
        </div>
    );

    // return (
    //     <div>
    //         <div className={`w-full px-2.5`}>
    //             <div className={`w-full px-2 bg-[#132126] border border-border rounded-lg py-2 [anchor-name:--select-box]`}>
    //                 <button
    //                     onClick={openDropdownMenu}
    //                     className={`w-full`}>
    //                     <div className={`grid grid-cols-3 place-items-center`}>
    //                         <Printer3D className={`size-8 justify-self-start self-center ml-4`} />
    //                         <div className={`flex flex-col ml-4`}>
    //                             <span className={`text-base font-bold self-start`}>K2 Pro</span>
    //                             <span className={`text-ok flex items-center gap-1`}>
    //                                 <span className={`inline-flex items-center after:[content:"●"] after:text-[8px]`} />
    //                                 <span className={`inline-flex items-center text-sm font-medium`}>
    //                                     Connected
    //                                 </span>
    //                             </span>
    //                         </div>
    //                         <div className={`pl-8`}>
    //                             <ChevronDown className={`transition-transform duration-600 ease-in-out ${opened ? "rotate-0" : "rotate-180"}`} />
    //                             {/*!opened ? <ChevronDown className={``} /> : <ChevronUp className={``} />*/}
    //                         </div>
    //                     </div>
    //                 </button>
    //             </div>


    //             <div className={`fixed [position-anchor:--select-box] [position-area:bottom_center] rounded-sm shadow-xl max-h-100 overflow-x-hidden overflow-y-auto bg-background border border-border w-[calc(100%-4px)] ${`grid transition-[grid-template-rows,visibility] duration-600 ease-in-out ${opened ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"
    //                 }`}`}>
    //                 <div className={`overflow-hidden`}>
    //                     <div className={``}>
    //                         <div className={`grid grid-cols-1 place-items-center transition-transform duration-600 ease-out ${opened ? "translate-y-0" : "-translate-y-2"
    //                             }`}>
    //                             {options.map((option, i) => (
    //                                 <DeviceSelectorItem
    //                                     name={option}
    //                                     value={option.toLowerCase()}
    //                                     key={i}
    //                                     className="pt-4"
    //                                 />
    //                             ))}
    //                         </div>
    //                     </div>
    //                 </div>
    //             </div>

    //         </div>
    //     </div>
    // )
}

export function ConnectionStatus({ connected }: { connected: boolean }) {
    return (
        <span
            className={`flex items-center gap-1.5 text-sm font-medium ${connected ? "text-ok" : "text-err"
                }`}
        >
            <span className={`size-2 rounded-full bg-current`} aria-hidden />
            {connected ? "Connected" : "Disconnected"}
        </span>
    );
}