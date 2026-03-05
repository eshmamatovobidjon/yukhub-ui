import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/stores/authStore';
import { logout as apiLogout } from '@/api/auth';
import { LanguageSelector } from './LanguageSelector';

export function Header() {
    const { t } = useTranslation();
    const { user, logout } = useAuthStore();

    const handleLogout = async () => {
        try {
            await apiLogout();
        } catch {
            // even if server fails, clear local state
        }
        logout();
        window.location.href = '/login';
    };

    return (
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
            <h1 className="text-xl font-bold text-blue-600">
                {t('header.appName')}
            </h1>
            <div className="flex items-center gap-4">
                <LanguageSelector />
                {user && (
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600 hidden sm:inline">
                            {user.username}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="text-sm text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
                        >
                            {t('auth.logout')}
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
}
