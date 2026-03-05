import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface MultiSelectProps {
    label: string;
    options: string[];
    selected: string[];
    onChange: (selected: string[]) => void;
    translateKey?: string;
}

export function MultiSelect({
    label,
    options,
    selected,
    onChange,
    translateKey,
}: MultiSelectProps) {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const toggle = (value: string) => {
        if (selected.includes(value)) {
            onChange(selected.filter((v) => v !== value));
        } else {
            onChange([...selected, value]);
        }
    };

    const getLabel = (value: string) =>
        translateKey ? t(`${translateKey}.${value}`, value) : value;

    return (
        <div ref={ref} className="relative">
            <label className="block text-xs font-medium text-gray-500 mb-1">
                {label}
            </label>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-full px-3 py-2 text-sm text-left border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
                {selected.length === 0 ? (
                    <span className="text-gray-400">—</span>
                ) : (
                    <span className="truncate block">
                        {selected.map(getLabel).join(', ')}
                    </span>
                )}
            </button>
            {open && (
                <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {options.map((option) => (
                        <label
                            key={option}
                            className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer text-sm"
                        >
                            <input
                                type="checkbox"
                                checked={selected.includes(option)}
                                onChange={() => toggle(option)}
                                className="mr-2 rounded"
                            />
                            {getLabel(option)}
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
}
