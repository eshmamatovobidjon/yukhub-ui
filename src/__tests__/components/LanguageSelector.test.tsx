import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LanguageSelector } from '@/components/layout/LanguageSelector';
import { TestWrapper } from '../testUtils';

describe('LanguageSelector', () => {
    it('renders three language buttons', () => {
        render(
            <TestWrapper>
                <LanguageSelector />
            </TestWrapper>
        );
        expect(screen.getByText('RU')).toBeInTheDocument();
        expect(screen.getByText('UZ')).toBeInTheDocument();
        expect(screen.getByText('EN')).toBeInTheDocument();
    });

    it('has aria-pressed on the active language', () => {
        render(
            <TestWrapper>
                <LanguageSelector />
            </TestWrapper>
        );
        // In tests, i18n is initialized with 'en'
        expect(screen.getByText('EN')).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByText('RU')).toHaveAttribute('aria-pressed', 'false');
    });
});
