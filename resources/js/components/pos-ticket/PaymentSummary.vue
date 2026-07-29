<script setup lang="ts">
import type { PaymentMethod, PosTicketPayload, TransactionLineItem } from '@/types/pos';
import { formatRupiah } from '@/utils/currency';

defineProps<{
    payload: PosTicketPayload;
    lineItems: TransactionLineItem[];
    paymentMethods: PaymentMethod[];
    subtotal: number;
    grandTotal: number;
    paidDeposit: number;
    remainingPayment: number;
    totalPaid: number;
}>();
</script>

<template>
    <article class="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 xl:p-5">
        <div class="border-b border-slate-100 pb-3">
            <div class="flex items-center justify-between gap-3">
                <h2 class="min-w-0 truncate text-xs font-bold text-slate-900 sm:text-sm">RINGKASAN & PEMBAYARAN</h2>
                <span class="max-w-32 shrink-0 truncate rounded-md bg-emerald-100 px-2 py-1 text-[10px] font-bold tracking-wide text-emerald-700 sm:max-w-none sm:px-2.5">
                    {{ payload.transactionCode }}
                </span>
            </div>
        </div>

        <div class="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
            <strong class="block text-sm leading-tight">Check-In Booking: {{ payload.bookingDeposit.customerName }}</strong>
            <span class="mt-1 block font-semibold">DP Terbayar: {{ formatRupiah(payload.bookingDeposit.paidAmount) }}</span>
            <span class="block">Sisa yang harus dibayar: <strong>{{ formatRupiah(remainingPayment) }}</strong></span>
        </div>

        <div class="mt-4 grid gap-1 border-b border-slate-100 pb-4">
            <div class="flex justify-between text-[11px] font-bold text-slate-400">
                <span>ITEM DETAIL</span>
                <span>SUBTOTAL</span>
            </div>
            <div v-for="item in lineItems" :key="item.id" class="flex min-w-0 justify-between gap-3 text-xs text-slate-600">
                <span class="min-w-0 truncate">{{ item.label }} ({{ item.quantity }}x)</span>
                <strong class="shrink-0 text-slate-700">{{ formatRupiah(item.subtotal) }}</strong>
            </div>
        </div>

        <div class="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_8rem_auto]">
            <input class="rounded-lg border border-slate-300 px-3 py-2 text-base outline-none placeholder:text-slate-400" type="text" placeholder="Keterangan Diskon / Promo">
            <input class="rounded-lg border border-slate-300 px-3 py-2 text-right text-base outline-none placeholder:text-slate-400" type="number" min="0" placeholder="Nominal Rp">
            <button class="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-4 text-xs font-bold text-white" type="button">Terapkan</button>
        </div>

        <div class="mt-4 rounded-xl bg-slate-950 p-3 text-slate-300 sm:p-4">
            <div class="flex justify-between gap-3 text-xs text-slate-400 sm:text-sm">
                <span>Subtotal:</span>
                <span class="shrink-0">{{ formatRupiah(subtotal) }}</span>
            </div>
            <div class="mt-2 flex items-end justify-between gap-3 border-t border-slate-800 pt-3">
                <span class="text-base font-bold tracking-tight text-amber-400 sm:text-base">GRAND TOTAL:</span>
                <strong class="shrink-0 text-lg font-bold tracking-tight text-amber-400 sm:text-xl">{{ formatRupiah(grandTotal) }}</strong>
            </div>
        </div>

        <div class="mt-4 flex items-center justify-between gap-3 text-xs font-semibold">
            <strong class="min-w-0 truncate">Metode Pembayaran Split:</strong>
            <button class="shrink-0 text-emerald-600" type="button">+ Tambah</button>
        </div>

        <div v-for="method in paymentMethods" :key="method.id" class="mt-2 grid gap-2 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
            <select class="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700" :value="method.id">
                <option :value="method.id">{{ method.name }}</option>
            </select>
            <input class="rounded-lg border border-slate-300 px-3 py-2 text-right text-base font-bold text-slate-900" type="number" min="0" :value="method.amount">
        </div>

        <div class="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs sm:text-sm">
            <div class="flex items-center justify-between gap-3 text-slate-500">
                <span>Total Dibayar:</span>
                <strong class="shrink-0 text-slate-900">{{ formatRupiah(totalPaid) }}</strong>
            </div>
            <div class="mt-1 flex items-center justify-between gap-3 text-rose-500">
                <span class="font-semibold">Kekurangan:</span>
                <strong class="shrink-0">{{ formatRupiah(Math.max(remainingPayment - totalPaid, 0)) }}</strong>
            </div>
        </div>

        <button class="mt-4 w-full rounded-xl bg-slate-300 px-3 py-3 text-center text-xs font-bold text-white shadow-sm sm:px-4 sm:text-sm" type="button" disabled>
            SIMPAN & CETAK NOTA
        </button>
    </article>
</template>
