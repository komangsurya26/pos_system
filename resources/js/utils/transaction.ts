import type { AddOnProduct, PaymentMethod, TicketCategory, TransactionLineItem } from '@/types/pos';

export function getTicketLineItems(tickets: TicketCategory[]): TransactionLineItem[] {
    return tickets
        .filter((ticket) => ticket.quantity > 0)
        .map((ticket) => ({
            id: ticket.id,
            type: 'ticket',
            label: `Tiket ${ticket.name.replace(' (Lokal)', '')}`,
            quantity: ticket.quantity,
            unitPrice: ticket.price,
            subtotal: ticket.quantity * ticket.price,
        }));
}

export function getAddOnLineItems(addOns: AddOnProduct[]): TransactionLineItem[] {
    return addOns
        .filter((addOn) => addOn.quantity > 0)
        .map((addOn) => ({
            id: addOn.id,
            type: 'add_on',
            label: addOn.name,
            quantity: addOn.quantity,
            unitPrice: addOn.price,
            subtotal: addOn.quantity * addOn.price,
        }));
}

export function sumSubtotal(items: TransactionLineItem[]): number {
    return items.reduce((sum, item) => sum + item.subtotal, 0);
}

export function sumVisitors(tickets: TicketCategory[]): number {
    return tickets.reduce((sum, ticket) => sum + ticket.quantity, 0);
}

export function sumPayments(payments: PaymentMethod[]): number {
    return payments.reduce((sum, payment) => sum + payment.amount, 0);
}
