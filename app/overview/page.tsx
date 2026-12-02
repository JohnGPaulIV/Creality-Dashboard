import { FilamentSpool } from "@/components/icons/filament-spool";
import Separator from "@/components/ui/graphics/separator";
import ComputerNav from "@/components/ui/navigation/nav";
import Section, { SectionAction } from "@/components/ui/section/Section";
import { Bell, Camera, ChevronRight, Droplet, Fan, Lightbulb, LucideIcon, Maximize2, PanelsTopLeft, Pause, Printer3D, Syringe, Thermometer, ToggleLeft, TriangleExclamationPoint, WavesVertical, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

// type TimeUnit = "seconds" | "minutes" | "hours" | "days";
// type TimeRemaining = {
//     amount: number;
//     unit: TimeUnit;
// };
// type FilamentLocation = {
//     cfs: number;
//     slot: "A" | "B" | "C" | "D";
// }
// type FilamentInfo = {
//     pos?: FilamentLocation | null;
//     brand?: string | null;
//     type?: string | null;
//     color?: string | null;
//     level?: number | null;
//     left?: number | null;
//     minTemp?: number | null;
//     maxTemp?: number | null;
//     humidity?: number | null
// }

// function addTime(date: Date, remaining: TimeRemaining): Date {
//     const multipliers: Record<TimeUnit, number> = {
//         seconds: 1000,
//         minutes: 60 * 1000,
//         hours: 60 * 60 * 1000,
//         days: 24 * 60 * 60 * 1000,
//     };

//     return new Date(date.getTime() + remaining.amount * multipliers[remaining.unit]);
// }

// function createFilament({
//     pos = null,
//     brand = null,
//     type = null,
//     color = null,
//     level = null,
//     left = null,
//     minTemp = null,
//     maxTemp = null,
//     humidity = null,
// }: FilamentInfo) {
//     return {
//         pos,
//         brand,
//         type,
//         color,
//         level,
//         left,
//         minTemp,
//         maxTemp,
//         humidity,
//     };
// }


type Slot = "A" | "B" | "C" | "D" | "E";

type Filament = {
    slot: Slot;
    type: string;
    color: string; // a real CSS color, so the spool can be drawn in it
    low?: boolean;
    feeding?: boolean;
};

const PRINT = {
    status: "Printing",
    file: "desk_bracket.gcode",
    layer: 84,
    totalLayers: 160,
    secondsLeft: 38 * 60, // keep one unit (seconds) and format only for display
};

const CFS = { unit: 1, temperature: 28, humidity: 24, drying: false };

const FILAMENTS: Filament[] = [
    { slot: "A", type: "PETG", color: "#2dd4bf", feeding: true },
    { slot: "B", type: "PETG", color: "#f4f4f5" },
    { slot: "C", type: "PETG", color: "#71717a" },
    { slot: "D", type: "PETG", color: "#f97316", low: true },
    // { slot: "E", type: "PLA", color: "#57a3e9", low: true },
];

const TEMPS: { label: string; icon: LucideIcon; current: number; target: number | null }[] = [
    { label: "Nozzle", icon: Syringe, current: 240, target: 245 },
    { label: "Bed", icon: WavesVertical, current: 78, target: 80 },
    { label: "Chamber", icon: Thermometer, current: 34, target: null },
];

function formatDuration(totalSeconds: number) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    return h > 0 ? `${h} h ${m} min` : `${m} min`;
}

export default function Overview() {
    // const PRINTER_STATUS = "Printing";
    // const CURRENT_PRINT = "desk_bracket.gcode";
    // const ON_LAYER = 84;
    // const TOTAL_LAYERS = 160;
    // const PRINT_COMPLETION_PCT = Math.floor(ON_LAYER / TOTAL_LAYERS);
    // const TIME_REMAINING: TimeRemaining = {
    //     amount: 38,
    //     unit: "minutes",
    // };
    // const ETA = addTime(new Date(), TIME_REMAINING);

    // const FILAMENTS = [
    //     createFilament({ brand: "Creality", color: "Red", type: "Hyper PLA" }),
    //     createFilament({ brand: "Creality", color: "Blue", type: "Hyper PLA" }),
    //     createFilament({ brand: "Creality", color: "Black", type: "Hyper PLA" }),
    //     createFilament({ brand: "Creality", color: "White", type: "Hyper PETG" }),
    // ];

    // const LOW_FILAMENT = true;

    // const temps = [
    //     {
    //         target: 245,
    //         current: 240,
    //         icon: Syringe,
    //         label: "Nozzle",
    //     },

    //     {
    //         target: 80,
    //         current: 78,
    //         icon: WavesVertical,
    //         label: "Bed",
    //     },

    //     {
    //         target: null,
    //         current: 34,
    //         icon: Thermometer,
    //         label: "Chamber",
    //     },
    // ];

    // Multiply by 100 BEFORE rounding: 84 / 160 = 0.525, and Math.floor(0.525) is 0.
    const progress = Math.round((PRINT.layer / PRINT.totalLayers) * 100);

    // Note: this is a server component, so the time is formatted in the
    // SERVER's time zone. Move it into a client component once it's live data.
    const eta = new Date(Date.now() + PRINT.secondsLeft * 1000).toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    });

    const lowSlots = FILAMENTS.filter((f) => f.low);

    return (
        <Section
            title="Overview"
            action={<SectionAction icon={Bell} label="Alerts" href="/alerts" />}
        >
            <Card className={`grid grid-cols-1 gap-4 py-4 *:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto_auto] lg:gap-0 lg:divide-x lg:divide-border`}>
                <div className={`flex min-w-0 flex-col justify-center gap-0.5`}>
                    <span className={`flex items-center gap-2 text-lg font-semibold`}>
                        <span className={`size-2.5 shrink-0 rounded-full bg-ok`} />
                        {PRINT.status}
                    </span>
                    <span className={`truncate`}>{PRINT.file}</span>
                    <span className={`text-sm text-secondary`}>
                        Layer {PRINT.layer} of {PRINT.totalLayers}
                    </span>
                </div>

                <div className={`flex flex-col justify-center gap-2`}>
                    <span className={`text-lg font-semibold tabular-nums`}>{progress}%</span>
                    <ProgressBar value={progress} />
                </div>

                <div className={`flex flex-col justify-center`}>
                    <span className={`text-2xl font-bold tabular-nums`}>{formatDuration(PRINT.secondsLeft)}</span>
                    <span className={`text-sm text-secondary`}>Time remaining</span>
                </div>

                <div className={`flex items-center`}>
                    <span className={`text-sm text-secondary`}>ETA {eta}</span>
                </div>
            </Card>

            {/* Low filament banners (one per low slot) */}
            {lowSlots.map((f) => (
                <div
                    key={f.slot}
                    role="status"
                    className={`flex items-center justify-between gap-4 rounded-2xl border border-warn/60 bg-warn/10 px-4 py-3`}
                >
                    <span className={`flex items-center gap-2`}>
                        <TriangleExclamationPoint className={`size-5 shrink-0 text-warn`} />
                        Slot {CFS.unit}
                        {f.slot} · Low filament
                    </span>
                    <Link
                        href="/filament"
                        className={`flex shrink-0 items-center gap-1 text-sm font-medium text-warn hover:underline`}
                    >
                        View filament
                        <ChevronRight className={`size-4`} />
                    </Link>
                </div>
            ))}

            <div className={`grid flex-1 gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]`}>
                <Card className={`flex flex-col gap-3 p-4`}>
                    <div className={`grid grid-cols-[1fr_auto_1fr] items-center gap-2`}>
                        <h2 className={`text-lg font-semibold`}>Print preview</h2>

                        <div className={`flex rounded-lg border border-border p-0.5`}>
                            <TabButton icon={Camera} label="Camera" active />
                            <TabButton icon={PanelsTopLeft} label="Plate" />
                        </div>

                        <button
                            type="button"
                            aria-label="Fullscreen"
                            className={`justify-self-end rounded-md p-1.5 text-secondary transition-colors hover:bg-selected/10 hover:text-primary`}
                        >
                            <Maximize2 className={`size-5`} />
                        </button>
                    </div>

                    <div className={`relative min-h-64 flex-1 overflow-hidden rounded-xl bg-black`}>
                        {/* Camera feed goes here: probably going to do something like <iframe className={`absolute inset-0 size-full object-cover`} ... /> */}
                        <span className={`absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold`}>
                            <span className={`size-2 rounded-full bg-ok`} />
                            LIVE
                        </span>
                    </div>
                </Card>

                <div className={`flex flex-col gap-4`}>
                    <Card className={`flex flex-col gap-1 p-4`}>
                        <h2 className={`text-lg font-semibold`}>Temperatures</h2>
                        <dl className={`grid grid-cols-[auto_1fr_auto_auto] gap-x-3 divide-y divide-border`}>
                            {TEMPS.map((t) => (
                                <div key={t.label} className={`col-span-4 grid grid-cols-subgrid items-center py-3`}>
                                    <t.icon className={`size-5 text-secondary`} />
                                    <dt>{t.label}</dt>
                                    <dd className={`text-right text-lg font-bold tabular-nums`}>{t.current}</dd>
                                    <dd className={`text-sm text-secondary tabular-nums`}>{t.target !== null ? `/ ${t.target} °C` : ""}</dd>
                                </div>
                            ))}
                        </dl>
                    </Card>

                    <Card className={`flex flex-1 flex-col gap-3 p-4`}>
                        <h2 className={`text-lg font-semibold`}>Filament · CFS {CFS.unit}</h2>

                        <div className={`flex items-center justify-between gap-4 text-sm text-secondary`}>
                            <span className={`flex items-center gap-1.5`}>
                                <Droplet className={`size-4`} />
                                {CFS.temperature} °C · {CFS.humidity}% RH
                            </span>

                            <span className={`flex items-center gap-1.5`}>
                                <Fan className={`flex items-center gap-1.5`} />
                                Drying {CFS.drying ? "on" : "off"}
                            </span>
                        </div>

                        <div className={`grid grid-cols-4 gap-2`}>
                            {FILAMENTS.map((f) => (
                                <SlotButton key={f.slot} unit={CFS.unit} filament={f} />
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            <Card className={`sticky bottom-0 z-10 flex flex-wrap items-center gap-3 px-4 py-3 shadow-[0_-8px_24px_rgb(0_0_0/0.35)]`}>
                <div className={`flex items-center gap-2 border-r border-border pr-4`}>
                    <Printer3D className={`size-5 text-secondary`} />
                    <span className={`font-semibold`}>K2 Pro</span>
                </div>

                <button
                    type="button"
                    className={`flex items-center gap-2 rounded-lg bg-selected px-4 py-2 font-semibold text-background transition-colors hover:bg-selected/85`}
                >
                    <Pause className={`size-4`} />
                    Pause print
                </button>

                <button
                    type="button"
                    role="switch"
                    aria-checked={false}
                    className={`flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm`}
                >
                    <Lightbulb className={`size-4`} />
                    Light
                    <span className={`relative h-5 w-9 rounded-full bg-border`} aria-hidden>
                        <span className={`absolute left-0.5 top-0.5 size-4 rounded-full bg-primary`} />
                    </span>
                </button>

                <button
                    type="button"
                    className={`ml-auto flex items-center gap-2 rounded-lg border border-err/60 px-4 py-2 font-semibold text-err transition-colors hover:bg-err/10`}
                >
                    <X className={`size-4`} />
                    Cancel print
                </button>
            </Card>

            {/* <div className={`w-full mx-2 rounded-2xl grid grid-cols-[auto_minmax(0,1fr)_auto_auto] divide-x divide-border py-4 *:px-6 position-items-center bg-select`}>
                <div className={`flex flex-col justify-center w-full h-full`}>
                    <span>Printing</span>
                    <span>desk_bracket.gcode</span>
                    <span className={`text-secondary`}>Layer 84 of 160</span>
                </div>

                <div className={`flex flex-col justify-center w-full h-full`}>
                    <span>52%</span>
                    <div className={`relative width-full rounded-full h-4 bg-primary`}>
                        <div className={`absolute left-0 w-[52%] h-full rounded-full bg-selected`} />
                    </div>
                </div>

                <div className={`flex flex-col justify-center w-full h-full`}>
                    <span>38 min</span>
                    <span className={`text-secondary`}>Time remaining</span>
                </div>

                <div className={`w-full h-full flex flex-col justify-center`}>
                    <span className={`text-secondary`}>ETA 7:42 PM</span>
                </div>
            </div>

            {LOW_FILAMENT && (
                <div className={`w-full bg-warn/40 border border-warn/80 rounded-2xl`}>
                    <div className={`flex justify-between items-center`}>
                        <div className={`flex gap-2`}>
                            <TriangleExclamationPoint className={`size-4 stroke-warn`} />
                            <span>Slot 1D · Low filament</span>
                        </div>

                        <Link href="/filament" className={`flex text-warn`}>
                            <span>View filament</span>
                            <ChevronRight className={`size-4`} />
                        </Link>
                    </div>
                </div>
            )}

            <div className={`grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-2`}>
                <div className={`flex flex-col`}>
                    <div className={`grid grid-cols-[1fr_auto_1fr]`}>
                        <div>Print preview</div>
                        <div className={`flex`}>
                            <button className={`flex justify-center items-center gap-1`}>
                                <Camera />
                                <span>Camera</span>
                            </button>
                            <button className={`flex justify-center items-center gap-1`}>
                                <PanelsTopLeft />
                                <span>Plate</span>
                            </button>
                        </div>
                        <Maximize2 />

                    </div>

                    <div className={`flex flex-1`}>
                        <div className={`bg-white`} />
                    </div>
                </div>

                <div className={`flex flex-col gap-4`}>
                    <dl className={`grid grid-cols-[auto_1fr_auto_auto] gap-x-3 divide-y divide-border`}>
                        {temps.map((t) => (
                            <div key={t.label} className={`col-span-4 grid grid-cols-subgrid items-center py-3`}>
                                <t.icon className={`size-5 text-secondary`} />
                                <dt>{t.label}</dt>
                                <dd className={`text-right text-lg font-bold tabular-nums`}>{t.current}</dd>
                                <dd className={`text-sm text-secondary tabular-nums`}>{t.target ? `/ ${t.target} °C` : ""}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className={`flex flex-col gap-2`}>
                        <span className="text-lg font-bold">Filament · CFS 2</span>
                        <div className={`flex justify-between items-center`}>
                            <div className={`flex gap-2 text-secondary`}>
                                <Droplet />
                                <span>28 °C · 24% RH</span>
                            </div>
                            <div className={`flex gap-2`}>
                                <Fan />
                                <span>Drying off</span>
                            </div>
                            <Separator />
                        </div>
                        <div className={`grid grid-cols-4 gap-2`}>
                            <button className={`flex flex-col gap-1 py-4 rounded-lg items-center border border-selected stroke-selected`} aria-pressed>
                                <FilamentSpool className={`size-12 text-selected`} />
                                <span>1A</span>
                                <span>PETG</span>
                                <span className={`bg-ok/60 border border-ok rounded-full px-4 mt-1`}>Feeding</span>
                            </button>

                            <button className={`flex flex-col gap-1 py-4 rounded-lg items-center border border-border stroke-white`} aria-pressed>
                                <FilamentSpool className={`size-12 text-white`} />
                                <span>1B</span>
                                <span>PETG</span>
                            </button>

                            <button className={`flex flex-col gap-1 py-4 rounded-lg items-center border border-border stroke-gray-500`} aria-pressed>
                                <FilamentSpool className={`size-12 text-gray-500`} />
                                <span>1C</span>
                                <span>PETG</span>
                            </button>

                            <button className={`flex flex-col gap-1 py-4 rounded-lg items-center border border-border stroke-orange-500`} aria-pressed>
                                <FilamentSpool className={`size-12 text-orange-500`} />
                                <span>1D</span>
                                <span>PETG</span>
                            </button>

                        </div>
                    </div>
                </div>
            </div>

            <div className={`sticky bottom-0 flex`}>
                <div className={`flex gap-1 border-r border-border`}>
                    <Printer3D />
                    <span className={`font-bold`}>K2 Pro</span>
                </div>
                <div className={`flex gap-2`}>
                    <button className={`flex gap-1 py-2 px-4 text-black bg-selected`}>
                        <Pause />
                        <span className={``}>Pause print</span>
                    </button>

                    <button className={`flex gap-1 bg-nav border border-border`}>
                        <Lightbulb />
                        <span>Light</span>
                        <ToggleLeft />
                    </button>
                </div>

                <button className={`flex gap-1 py-2 px-4 ml-auto`}>
                    <X className={`text-err`} />
                    <span className={`text-err`}>Cancel print</span>
                </button>
            </div> */}
        </Section>
    );
}

function Card({
    className = "",
    children,
}: {
    className?: string;
    children: ReactNode;
}) {
    return (
        <div className={`rounded-2xl border border-border bg-card ${className}`}>
            {children}
        </div>
    );
}

function ProgressBar({ value }: { value: number }) {
    return (
        <div
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={100}
            className={`h-3 overflow-hidden rounded-full bg-border`}
        >
            <div className={`h-full rounded-full bg-selected`} style={{ width: `${value}%` }}>

            </div>
        </div>
    );
}

function TabButton({ icon: Icon, label, active = false }: { icon: LucideIcon; label: string; active?: boolean }) {
    return (
        <button
            type="button"
            aria-pressed={active}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-sm font-medium transition-colors
                ${active ? "bg-selected/15 text-selected" : "text-secondary hover:text-primary"
                }`}
        >
            <Icon className={`size-4`} />
            {label}
        </button>
    );
}

function SlotButton({ unit, filament: f }: { unit: number; filament: Filament }) {
    return (
        <button
            type="button"
            aria-pressed={!!f.feeding}
            className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 transition-colors
                ${f.feeding ? "border-selected bg-selected/5" : "border-border hover:border-secondary"
                }`}
        >
            <FilamentSpool className={`size-10`} style={{ color: f.color }} />
            <span className={`flex items-center gap-1 font-semibold`}>
                {unit}
                {f.slot}
                {f.low && <TriangleExclamationPoint className={`size-4 text-warn`} aria-label="Low filament" />}
            </span>
            <span className={`text-sm text-secondary`}>{f.type}</span>
            {f.feeding && (
                <span className={`mt-1 rounded-full border border-ok/60 bg-ok/10 px-2 text-xs font-medium text-ok`}>
                    Feeding
                </span>
            )}
        </button>
    );
}