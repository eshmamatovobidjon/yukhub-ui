import { useTranslation } from 'react-i18next';

const LANGS = [
    { code: 'ru', label: 'RU' },
    { code: 'uz', label: 'UZ' },
    { code: 'en', label: 'EN' },
];

export function LanguageSelector() {
    const { i18n } = useTranslation();
    return (
        <div className="flex gap-1">
            {LANGS.map(({ code, label }) => (
                <button
                    key={code}
                    onClick={() => i18n.changeLanguage(code)}
                    className={`px-2 py-1 rounded text-sm font-medium transition-colors cursor-pointer ${i18n.language.startsWith(code)
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-500 hover:bg-gray-100'
                        }`}
                    aria-pressed={i18n.language.startsWith(code)}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
