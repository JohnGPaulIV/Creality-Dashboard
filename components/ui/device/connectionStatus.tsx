export default function ConnectionStatus({ connected }: { connected: boolean }) {
    return (
        <span
            className={`flex items-center gap-1.5 text-sm font-medium ${connected ? "text-ok" : "text-err"}`}
        >
            <span className={`size-2 shrink-0 rounded-full bg-current`} aria-hidden />
            {connected ? "Connected" : "Disconnected"}
        </span>
    );
}