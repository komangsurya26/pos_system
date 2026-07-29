import type { PosTicketPayload } from '@/types/pos';

export interface ApiResponse<TData> {
    data: TData;
    message?: string;
}

export interface PricePreviewRequest {
    tenantId: string;
    ticketType: 'Regular' | 'Rombongan';
    tickets: Array<{
        id: string;
        quantity: number;
    }>;
    addOns: Array<{
        id: string;
        quantity: number;
    }>;
    bookingCode?: string;
    discount: {
        note: string;
        amount: number;
    };
    payments: Array<{
        methodId: string;
        amount: number;
    }>;
}

export type PosTicketBootstrapResponse = ApiResponse<PosTicketPayload>;
