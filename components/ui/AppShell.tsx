import { ReactNode } from "react";
import ComputerNav from "./navigation/nav";

export default function AppShell({ children }: { children?: ReactNode }) {
    return (
        <div className={`grid h-dvh grid-cols-1 lg:grid-cols-[auto_1fr]`}>
            <aside className={`hidden lg:block`}>
                <ComputerNav />
            </aside>


            <main className={`min-w-0 overflow-y-auto`}>
                {children}
            </main>

        </div>
    )
}