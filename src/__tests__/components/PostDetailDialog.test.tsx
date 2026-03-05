import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PostDetailDialog } from '@/components/posts/PostDetailDialog';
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

describe('PostDetailDialog', () => {
    const onClose = vi.fn();

    it('renders nothing when post is null', () => {
        const { container } = render(
            <TestWrapper>
                <PostDetailDialog post={null} open={false} onClose={onClose} />
            </TestWrapper>
        );
        expect(container.querySelector('dialog')).toBeNull();
    });

    it('renders dialog with post details when open', () => {
        render(
            <TestWrapper>
                <PostDetailDialog post={mockPost} open={true} onClose={onClose} />
            </TestWrapper>
        );
        // The heading contains both region names
        const headings = screen.getAllByText(/Tashkent/);
        expect(headings.length).toBeGreaterThanOrEqual(1);
        const headings2 = screen.getAllByText(/Bukhara/);
        expect(headings2.length).toBeGreaterThanOrEqual(1);
    });

    it('renders the original message text', () => {
        render(
            <TestWrapper>
                <PostDetailDialog post={mockPost} open={true} onClose={onClose} />
            </TestWrapper>
        );
        expect(
            screen.getByText(/Тошкент - Бухоро 4\.7 млн/)
        ).toBeInTheDocument();
    });

    it('renders Open in Telegram link', () => {
        render(
            <TestWrapper>
                <PostDetailDialog post={mockPost} open={true} onClose={onClose} />
            </TestWrapper>
        );
        const tgLink = screen.getByText('Open in Telegram');
        expect(tgLink).toHaveAttribute('href', 'https://t.me/yukuzrus/100');
        expect(tgLink).toHaveAttribute('target', '_blank');
    });

    it('renders close button', () => {
        render(
            <TestWrapper>
                <PostDetailDialog post={mockPost} open={true} onClose={onClose} />
            </TestWrapper>
        );
        expect(screen.getByLabelText('Close')).toBeInTheDocument();
    });

    it('renders all detail fields', () => {
        render(
            <TestWrapper>
                <PostDetailDialog post={mockPost} open={true} onClose={onClose} />
            </TestWrapper>
        );
        expect(screen.getByText('Origin')).toBeInTheDocument();
        expect(screen.getByText('Destination')).toBeInTheDocument();
        expect(screen.getByText('Cargo type')).toBeInTheDocument();
        expect(screen.getByText('Weight')).toBeInTheDocument();
        expect(screen.getByText('Price')).toBeInTheDocument();
        expect(screen.getByText('Phone')).toBeInTheDocument();
    });
});
