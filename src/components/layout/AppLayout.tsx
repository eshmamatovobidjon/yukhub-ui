import type { ReactNode } from 'react';
import { Header } from './Header';

interface AppLayoutProps {
    sidebar: ReactNode;
    children: ReactNode;
}

export function AppLayout({ sidebar, children }: AppLayoutProps) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <div className="flex">
                {sidebar}
                <main className="flex-1 min-w-0 p-4 lg:p-6">{children}</main>
            </div>
        </div>
    );
}
