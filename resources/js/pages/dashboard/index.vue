<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue';
import { CalendarCheck, CalendarClock, Plus, ReceiptText, Sparkles, TrendingUp, UsersRound } from 'lucide-vue-next';
import { formatRupiah } from '@/utils/currency';

const metrics = [
    {
        label: 'Total Pendapatan Hari Ini',
        value: formatRupiah(12850000),
        note: '+14.2% dari kemarin',
        tone: 'success',
        icon: TrendingUp,
    },
    {
        label: 'Pengunjung Hari Ini',
        value: '128 Orang',
        note: '92 WNI | 24 WNA | 12 KITAS',
        tone: 'primary',
        icon: UsersRound,
    },
    {
        label: 'Add-Ons Terjual',
        value: '84 Aktivitas',
        note: 'Jerapah Feed #1',
        tone: 'warning',
        icon: Sparkles,
    },
    {
        label: 'Booking Aktif Hari Ini',
        value: '3 Booking',
        note: '2 Belum Check-in',
        tone: 'danger',
        icon: CalendarClock,
    },
];

const transactions = [
    { code: 'TRX-20260126-0001', visitor: 'Ahmad Fauzi', subtotal: 1350000, methods: ['Cash', 'Transfer BCA', 'QRIS'] },
    { code: 'TRX-20260126-0002', visitor: 'Rina Wijaya', subtotal: 270000, methods: ['QRIS'] },
    { code: 'TRX-20260125-0003', visitor: 'Michael Tan', subtotal: 675000, methods: ['Cash'] },
];

const bookings = [
    { name: 'Budi Santoso', code: 'BK-20260126-0001', time: '10:00 WIB', deposit: 350000 },
    { name: 'Siti Rahayu', code: 'BK-20260126-0002', time: '11:00 WIB', deposit: 250000 },
];
</script>

<template>
    <PageHeader
        title="Dashboard Operasional - Kebun Binatang Ragunan"
        subtitle="Ringkasan performa penjualan tiket, pengunjung, dan statistik operasional."
    />

    <div class="grid max-w-full gap-3 p-3 sm:gap-4 sm:p-4 xl:gap-5">
        <section class="grid gap-3 xl:grid-cols-4">
            <article v-for="metric in metrics" :key="metric.label" class="flex min-h-20 min-w-0 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-sm sm:min-h-24 sm:px-4 sm:py-4">
                <div class="grid min-w-0 gap-1">
                    <span class="text-xs font-semibold text-slate-500">{{ metric.label }}</span>
                    <strong class="truncate text-lg font-bold tracking-tight text-slate-950 sm:text-xl">{{ metric.value }}</strong>
                    <small class="w-fit max-w-full truncate rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-600">{{ metric.note }}</small>
                </div>
                <span
                    class="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-slate-500 sm:size-11"
                    :class="{
                        'bg-emerald-50 text-emerald-600': metric.tone === 'success',
                        'bg-blue-50 text-blue-600': metric.tone === 'primary',
                        'bg-amber-50 text-amber-600': metric.tone === 'warning',
                        'bg-rose-50 text-rose-600': metric.tone === 'danger',
                    }"
                >
                    <component :is="metric.icon" class="size-5" />
                </span>
            </article>
        </section>

        <section class="grid max-w-full gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
            <article class="min-h-96 min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 xl:p-5">
                <div class="mb-4 flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div class="min-w-0">
                        <h3 class="truncate text-sm font-bold text-slate-900 sm:text-base">Transaksi Terakhir Kasir Lobby</h3>
                        <p class="text-xs text-slate-500">Realtime feed penjualan tiket & add-ons</p>
                    </div>
                    <button class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-semibold text-emerald-700 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5" type="button">
                        <Plus class="size-3.5" />
                        <span class="hidden sm:inline">Transaksi Baru</span>
                    </button>
                </div>

                <div class="w-full max-w-full overflow-x-auto">
                    <table class="w-max min-w-[48rem] divide-y divide-slate-100 text-xs">
                        <thead class="bg-slate-50 text-left text-slate-500">
                            <tr>
                                <th class="px-3 py-2.5 font-semibold">No. Transaksi</th>
                                <th class="px-3 py-2.5 font-semibold">Pengunjung</th>
                                <th class="px-3 py-2.5 font-semibold">Subtotal</th>
                                <th class="px-3 py-2.5 font-semibold">Metode Bayar</th>
                                <th class="px-3 py-2.5 font-semibold">Status</th>
                                <th class="px-3 py-2.5 font-semibold">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100">
                            <tr v-for="transaction in transactions" :key="transaction.code">
                                <td class="px-3 py-3 font-semibold text-slate-900">{{ transaction.code }}</td>
                                <td class="px-3 py-3 text-slate-700">{{ transaction.visitor }}</td>
                                <td class="px-3 py-3 font-semibold text-emerald-600">{{ formatRupiah(transaction.subtotal) }}</td>
                                <td class="px-3 py-3">
                                    <span v-for="method in transaction.methods" :key="method" class="mr-1 inline-flex rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-600 last:mr-0">
                                        {{ method }}
                                    </span>
                                </td>
                                <td class="px-3 py-3"><span class="rounded-md bg-emerald-100 px-2 py-1 text-[11px] font-bold text-emerald-700">LUNAS</span></td>
                                <td class="px-3 py-3 font-semibold text-slate-500">
                                    <button class="inline-flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5" type="button">
                                        <ReceiptText class="size-3.5" />
                                        <span class="hidden sm:inline">Nota</span>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </article>

            <aside class="grid min-w-0 gap-3 sm:gap-4">
                <article class="grid min-w-0 gap-3 rounded-xl bg-slate-950 p-3 text-slate-100 shadow-sm sm:p-4">
                    <h3 class="text-sm font-bold text-amber-400 sm:text-base">Peringatan Operasional Lobby</h3>
                    <p class="text-xs leading-5 text-slate-300">Target transaksi lobby: &lt; 2 menit per antrean pengunjung.</p>
                    <RouterLink :to="{ name: 'pos-ticket' }" class="rounded-lg bg-emerald-600 px-3 py-2.5 text-center text-xs font-bold text-white">
                        Buka POS Kasir Cepat
                    </RouterLink>
                    <RouterLink :to="{ name: 'add-ons-extra' }" class="rounded-lg bg-slate-700 px-3 py-2.5 text-center text-xs font-bold text-white">
                        Jual Add-Ons Saja
                    </RouterLink>
                </article>

                <article class="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
                    <h3 class="mb-3 text-sm font-bold text-slate-900 sm:text-base">Booking Perlu Check-In</h3>
                    <div class="grid gap-2">
                        <div v-for="booking in bookings" :key="booking.code" class="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                            <div class="min-w-0">
                                <strong class="block text-xs font-semibold text-slate-900">{{ booking.name }}</strong>
                                <span class="block truncate text-[11px] text-slate-500">{{ booking.code }} - {{ booking.time }}</span>
                                <small class="mt-1 inline-flex rounded-md bg-amber-200 px-2 py-1 text-[11px] font-bold text-amber-800">DP {{ formatRupiah(booking.deposit) }}</small>
                            </div>
                            <button class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-xs font-bold text-white sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-2" type="button">
                                <CalendarCheck class="size-3.5" />
                                <span class="hidden sm:inline">Check-In</span>
                            </button>
                        </div>
                    </div>
                </article>
            </aside>
        </section>
    </div>
</template>
