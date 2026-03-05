import { useTranslation } from 'react-i18next';
import { LoginForm } from '@/components/auth/LoginForm';
import { LanguageSelector } from '@/components/layout/LanguageSelector';

export function LoginPage() {
    const { t } = useTranslation();
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-blue-600">
                        {t('header.appName')}
                    </h1>
                    <LanguageSelector />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    {t('auth.login')}
                </h2>
                <LoginForm />
            </div>
        </div>
    );
}
