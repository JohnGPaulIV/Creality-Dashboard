import { Check } from "lucide-react";

import { Device } from "@/lib/devices";

import ConnectionStatus from "./connectionStatus";


export default function DeviceSelectorItem({
    device,
    selected,
    onSelect,
}: {
    device: Device;
    selected: boolean;
    onSelect: () => void;
}) {
    return (
        <li className={`border-b border-border last:border-b-0`}>
            <button
                type="button"
                onClick={onSelect}
                aria-current={selected || undefined}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left outline-none hover:bg-selected/10 focus-visible:bg-selected/10`}
            >
                <div className={`flex min-w-0 flex-col`}>
                    <span className={`truncate font-medium`}>{device.name}</span>
                    <ConnectionStatus connected={device.connected} />
                </div>
                {selected && <Check className={`size-4 shrink-0 text-selected`} aria-hidden />}
            </button>
        </li>
    );
}