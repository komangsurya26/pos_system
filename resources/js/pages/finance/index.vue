<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue';
import { Plus, TrendingUp, Wallet } from 'lucide-vue-next';
import { formatRupiah } from '@/utils/currency';

const journals = [
    { code: 'FIN-001', date: '2026-01-26', type: 'Pemasukan', category: 'Penjualan Tiket', description: 'Rekap harian kasir lobby', amount: 45000000 },
    { code: 'FIN-002', date: '2026-01-26', type: 'Pemasukan', category: 'Penjualan Add-Ons', description: 'Rekap pidding & paket hewan', amount: 12500000 },
    { code: 'FIN-003', date: '2026-01-25', type: 'Pengeluaran', category: 'Pakan Hewan', description: 'Pembelian rumput gajah & buah jerapah', amount: -15000000 },
    { code: 'FIN-004', date: '2026-01-24', type: 'Pengeluaran', category: 'Perawatan Hewan', description: 'Pemeriksaan rutin dokter hewan', amount: -8000000 },
    { code: 'FIN-005', date: '2026-01-24', type: 'Pengeluaran', category: 'Gaji Karyawan', description: 'Pembayaran gaji staff bulan Januari', amount: -25000000 },
];
</script>

<template>
    <PageHeader
        title="Modul Keuangan Operasional"
        subtitle="Catat pemasukan kasir dan pengeluaran operasional (pakan hewan, bensin, dll)."
    />

    <div class="grid gap-4 p-4 xl:gap-5">
        <section class="grid gap-3 md:grid-cols-3">
            <article class="flex min-h-24 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                <div class="grid gap-1">
                    <span class="text-xs font-semibold text-slate-500">Total Pemasukan Kas</span>
                    <strong class="text-xl font-bold tracking-tight text-emerald-600">{{ formatRupiah(57500000) }}</strong>
                </div>
                <span class="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <TrendingUp class="size-5" />
                </span>
            </article>
            <article class="flex min-h-24 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                <div class="grid gap-1">
                    <span class="text-xs font-semibold text-slate-500">Total Pengeluaran Kas</span>
                    <strong class="text-xl font-bold tracking-tight text-rose-600">{{ formatRupiah(48000000) }}</strong>
                </div>
                <span class="inline-flex size-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <Wallet class="size-5" />
                </span>
            </article>
            <article class="flex min-h-24 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                <div class="grid gap-1">
                    <span class="text-xs font-semibold text-slate-500">Saldo Akhir Bersih</span>
                    <strong class="text-xl font-bold tracking-tight text-slate-950">{{ formatRupiah(9500000) }}</strong>
                </div>
                <span class="inline-flex size-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                    <Wallet class="size-5" />
                </span>
            </article>
        </section>

        <section class="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:p-5">
            <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <h3 class="text-base font-bold text-slate-900">Jurnal Transaksi Kas Operasional</h3>
                <button class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm" type="button">
                    <Plus class="size-3.5" />
                    Input Transaksi Kas
                </button>
            </div>
            <div class="w-full max-w-full overflow-x-auto">
                <table class="w-max min-w-[64rem] divide-y divide-slate-100 text-xs">
                    <thead class="bg-slate-50 text-left text-slate-500">
                        <tr>
                            <th class="min-w-32 whitespace-nowrap px-4 py-2.5 font-semibold">No. FIN</th>
                            <th class="min-w-36 whitespace-nowrap px-4 py-2.5 font-semibold">Tanggal</th>
                            <th class="min-w-36 whitespace-nowrap px-4 py-2.5 font-semibold">Tipe</th>
                            <th class="min-w-48 whitespace-nowrap px-4 py-2.5 font-semibold">Kategori</th>
                            <th class="min-w-80 whitespace-nowrap px-4 py-2.5 font-semibold">Deskripsi</th>
                            <th class="min-w-44 whitespace-nowrap px-4 py-2.5 text-right font-semibold">Nominal</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <tr v-for="journal in journals" :key="journal.code">
                            <td class="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{{ journal.code }}</td>
                            <td class="whitespace-nowrap px-4 py-3 text-slate-700">{{ journal.date }}</td>
                            <td class="whitespace-nowrap px-4 py-3">
                                <span :class="['rounded-md px-2 py-1 text-[11px] font-bold', journal.type === 'Pemasukan' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700']">
                                    {{ journal.type }}
                                </span>
                            </td>
                            <td class="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{{ journal.category }}</td>
                            <td class="whitespace-nowrap px-4 py-3 text-slate-500">{{ journal.description }}</td>
                            <td class="whitespace-nowrap px-4 py-3" :class="['text-right font-semibold', journal.amount > 0 ? 'text-emerald-600' : 'text-rose-600']">
                                {{ journal.amount > 0 ? '+' : '-' }} {{ formatRupiah(Math.abs(journal.amount)) }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>
