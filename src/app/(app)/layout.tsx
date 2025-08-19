import { Sidebar } from "@/components/layout/sidebar";
import { AppShell } from "@/components/shared/app-shell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background">
            <Sidebar />
            <main className="lg:ml-64 min-h-screen">
                <AppShell>
                    {children}
                </AppShell>
            </main>
        </div>
    );
}
