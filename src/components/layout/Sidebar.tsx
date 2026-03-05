import type { ReactNode } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface SidebarProps {
    filterPanel: ReactNode;
    savedSearchesPanel: ReactNode;
}

export function Sidebar({ filterPanel, savedSearchesPanel }: SidebarProps) {
    const { t } = useTranslation();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Mobile toggle button */}
            <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden fixed bottom-4 left-4 z-40 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors cursor-pointer"
                aria-label={t('filters.title')}
            >
                {t('filters.title')}
            </button>

            {/* Mobile overlay */}
            {mobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/40 z-40"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar panel */}
            <aside
                className={`
          fixed lg:sticky top-0 lg:top-[57px] left-0 z-50 lg:z-10
          w-80 h-full lg:h-[calc(100vh-57px)]
          bg-white border-r border-gray-200
          overflow-y-auto
          transform transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                {/* Close button for mobile */}
                <div className="lg:hidden flex justify-end p-2">
                    <button
                        onClick={() => setMobileOpen(false)}
                        className="p-2 text-gray-500 hover:text-gray-700 cursor-pointer"
                        aria-label="Close"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-4 space-y-6">
                    {savedSearchesPanel}
                    <hr className="border-gray-200" />
                    {filterPanel}
                </div>
            </aside>
        </>
    );
}
