import { Check } from "lucide-react";
import { Device, ConnectionStatus } from "./deviceSelector";

// export default function DeviceSelectorItem({
//     value,
//     name,
//     className,
// }: {
//     value?: string;
//     name: string;
//     className?: string;
// }) {
//     return (
//         <div className={`shadow-lg hover:bg-selected w-full border-b border-border flex flex-col justify-center items-center ${className}`}>
//             <div className="pb-4 h-full flex justify-center items-center">
//                 <span className={``}>{name}</span>
//             </div>
//             {/* <div className={`w-full flex justify-center items-center`}>
//                 <div className={`w-[calc(100%-24px)] justify-self-center bg-gray-600/70 h-px px-2`} />
//             </div> */}
//         </div>
//     )
// }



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
                className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left outline-none hover:bg-selected focus-visible:bg-selected`}
            >
                <div className={`flex flex-col`}>
                    <span className={`font-medium`}>{device.name}</span>
                    <ConnectionStatus connected={device.connected} />
                </div>
                {selected && <Check className={`size-4 shrink-0`} aria-hidden />}
            </button>
        </li>
    )
}