export type TransactionItemType = 'ticket' | 'add_on';

export interface Tenant {
    id: string;
    name: string;
    code: string;
}

export interface SimulatedRole {
    id: string;
    name: string;
    scope: string;
}

export interface SidebarNavigationItem {
    name: string;
    active: boolean;
    routeName: string;
}

export interface TicketCategory {
    id: string;
    name: string;
    description?: string;
    price: number;
    quantity: number;
}

export interface AddOnProduct {
    id: string;
    name: string;
    category: 'Pidding' | 'Paket' | 'Layanan';
    price: number;
    quantity: number;
}

export interface BookingDeposit {
    bookingCode: string;
    customerName: string;
    openedAmount: number;
    paidAmount: number;
}

export interface PaymentMethod {
    id: string;
    name: string;
    amount: number;
}

export interface TransactionLineItem {
    id: string;
    type: TransactionItemType;
    label: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}

export interface PosTicketPayload {
    transactionCode: string;
    tenant: Tenant;
    tenants: Tenant[];
    simulatedRole: SimulatedRole;
    roles: SimulatedRole[];
    ticketType: 'Regular' | 'Rombongan';
    ticketCategories: TicketCategory[];
    addOns: AddOnProduct[];
    bookingDeposit: BookingDeposit;
    paymentMethods: PaymentMethod[];
}
