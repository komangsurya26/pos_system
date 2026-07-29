import type { PosTicketPayload } from '@/types/pos';

export const posTicketDummy: PosTicketPayload = {
    transactionCode: 'TRX-20260126-AUTO',
    tenant: {
        id: 'tenant-kb-001',
        name: 'Kebun Binatang Ragunan',
        code: 'KB-001',
    },
    tenants: [
        { id: 'tenant-kb-001', name: 'Kebun Binatang Ragunan', code: 'KB-001' },
        { id: 'tenant-kb-002', name: 'Gembira Loka Zoo', code: 'KB-002' },
    ],
    simulatedRole: {
        id: 'company-admin',
        name: 'Company Admin',
        scope: 'Kebun Binatang',
    },
    roles: [
        { id: 'company-admin', name: 'Company Admin', scope: 'Kebun Binatang' },
        { id: 'cashier-ticket', name: 'Kasir Tiket', scope: 'Outlet' },
        { id: 'finance-admin', name: 'Finance Admin', scope: 'Company' },
    ],
    ticketType: 'Regular',
    ticketCategories: [
        { id: 'ticket-wni', name: 'WNI (Lokal)', price: 100000, quantity: 5 },
        { id: 'ticket-wna', name: 'WNA (Mancanegara)', price: 200000, quantity: 2 },
        { id: 'ticket-kitas', name: 'WNA KITAS', price: 150000, quantity: 4 },
    ],
    addOns: [
        { id: 'addon-feed-giraffe', name: 'Beri Makan Jerapah', category: 'Pidding', price: 50000, quantity: 2 },
        { id: 'addon-feed-monkey', name: 'Beri Makan Monyet', category: 'Pidding', price: 35000, quantity: 1 },
        { id: 'addon-bathing-elephant', name: 'Bathing Elephant', category: 'Paket', price: 75000, quantity: 1 },
        { id: 'addon-photo-tiger', name: 'Foto Bersama Harimau', category: 'Paket', price: 60000, quantity: 2 },
        { id: 'addon-tour-guide', name: 'Tour Guide Personal', category: 'Layanan', price: 100000, quantity: 3 },
    ],
    bookingDeposit: {
        bookingCode: 'DP-350.000',
        customerName: 'Budi Santoso',
        openedAmount: 1225000,
        paidAmount: 350000,
    },
    paymentMethods: [
        { id: 'cash', name: 'Cash / Tunai', amount: 0 },
    ],
};
