import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CargoCard } from '@/components/posts/CargoCard';
import { TestWrapper } from '../testUtils';
import type { CargoPost } from '@/types';

const mockPost: CargoPost = {
    id: 1,
    tg_message_id: 100,
    tg_group_name: '@yukuzrus',
    original_text: 'Тошкент - Бухоро 4.7 млн\nТент 20т',
    posted_at: '2026-03-04T15:42:00Z',
    origin_raw: 'Toshkent',
    origin_region: 'Tashkent',
    dest_raw: 'Buxoro',
    dest_region: 'Bukhara',
    dest_country: null,
    cargo_type: 'chips',
    cargo_weight_kg: 3000,
    cargo_volume_m3: null,
    truck_type: 'tent',
    truck_tonnage: 20,
    pickup_date: '2026-03-05',
    contact_phone: '+998 93 951 5177',
    price_raw: '3.5 млн',
    price_usd: 275,
    parse_confidence: 0.85,
    collected_at: '2026-03-04T15:45:00Z',
};

describe('CargoCard', () => {
    const onOpenDetail = vi.fn();

    it('renders origin and destination regions', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        expect(screen.getByText(/Tashkent/)).toBeInTheDocument();
        expect(screen.getByText(/Bukhara/)).toBeInTheDocument();
    });

    it('renders cargo type and weight', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        expect(screen.getByText(/Chips/)).toBeInTheDocument();
        expect(screen.getByText(/3 000/)).toBeInTheDocument();
    });

    it('renders truck type and tonnage', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        expect(screen.getByText(/Curtainsider/)).toBeInTheDocument();
        expect(screen.getByText(/20 т/)).toBeInTheDocument();
    });

    it('renders price', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        expect(screen.getByText(/275 \$/)).toBeInTheDocument();
    });

    it('renders phone number as link', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        const phoneLink = screen.getByText('+998 93 951 5177');
        expect(phoneLink).toBeInTheDocument();
        expect(phoneLink.closest('a')).toHaveAttribute(
            'href',
            'tel:+998 93 951 5177'
        );
    });

    it('renders Telegram link', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        const tgLink = screen.getByText('➡ TG');
        expect(tgLink).toHaveAttribute(
            'href',
            'https://t.me/yukuzrus/100'
        );
    });

    it('renders Details button', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        expect(screen.getByText('Details')).toBeInTheDocument();
    });

    it('calls onOpenDetail when Details is clicked', async () => {
        const { default: userEvent } = await import('@testing-library/user-event');
        const user = userEvent.setup();
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        await user.click(screen.getByText('Details'));
        expect(onOpenDetail).toHaveBeenCalledWith(mockPost);
    });

    it('shows low confidence warning when parse_confidence < 0.7', () => {
        const lowConfPost = { ...mockPost, parse_confidence: 0.5 };
        render(
            <TestWrapper>
                <CargoCard post={lowConfPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        expect(screen.getByText('⚠')).toBeInTheDocument();
    });

    it('does not show low confidence warning when parse_confidence >= 0.7', () => {
        render(
            <TestWrapper>
                <CargoCard post={mockPost} onOpenDetail={onOpenDetail} />
            </TestWrapper>
        );
        expect(screen.queryByText('⚠')).not.toBeInTheDocument();
    });
});
