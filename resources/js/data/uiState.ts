import type { SidebarNavigationItem } from '@/types/pos';

export const sidebarItems: SidebarNavigationItem[] = [
    { name: 'Dashboard Kebun', active: false, routeName: 'dashboard' },
    { name: 'POS Kasir Tiket', active: true, routeName: 'pos-ticket' },
    { name: 'Tambah Add-Ons Extra', active: false, routeName: 'add-ons-extra' },
    { name: 'Booking & DP (Check-In)', active: false, routeName: 'booking-check-in' },
    { name: 'Refund & Pembatalan', active: false, routeName: 'refund' },
    { name: 'Keuangan Operasional', active: false, routeName: 'finance' },
    { name: 'Laporan & Analytics', active: false, routeName: 'analytics' },
    { name: 'Master Data & Harga', active: false, routeName: 'master-pricing' },
    { name: 'Manajemen User Staff', active: false, routeName: 'users' },
    { name: 'Kategori Transaksi', active: false, routeName: 'transaction-categories' },
];
