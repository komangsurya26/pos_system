<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue';
import { RotateCcw } from 'lucide-vue-next';
</script>

<template>
    <PageHeader
        title="Refund & Pembatalan Transaksi"
        subtitle="Proses refund kelebihan bayar, komplain, atau pembatalan DP sesuai aturan periode."
    />

    <div class="grid max-w-full justify-items-center p-3 sm:p-4 xl:p-5">
        <section class="w-full max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 xl:p-5">
            <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div class="min-w-0">
                    <h3 class="truncate text-sm font-bold text-slate-900 sm:text-base">Form Pengajuan Refund Transaksi / Pembatalan DP</h3>
                    <p class="text-xs text-slate-500">Refund sesuai aturan pembatalan H-7 (100%), H-3 (50%), H-2 (0%).</p>
                </div>
            </div>

            <label class="mb-1 block text-xs font-semibold text-slate-600">No. Transaksi / Booking *</label>
            <select class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700 outline-none">
                <option>-- Pilih Transaksi atau Booking --</option>
            </select>

            <label class="mb-1 mt-3 block text-xs font-semibold text-slate-600">Alasan Refund *</label>
            <textarea class="w-full rounded-lg border border-slate-300 px-3 py-2 text-base outline-none placeholder:text-slate-400" placeholder="Jelaskan alasan refund / pembatalan..." rows="4"></textarea>

            <div class="mt-3 grid gap-3 md:grid-cols-2">
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-600">Nominal Refund Rp *</label>
                    <input class="w-full rounded-lg border border-slate-300 px-3 py-2 text-base font-bold text-rose-600 outline-none" value="100000" type="number" min="0" inputmode="numeric">
                </div>
                <div>
                    <label class="mb-1 block text-xs font-semibold text-slate-600">Metode Refund *</label>
                    <select class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700 outline-none">
                        <option>Cash (Tunai)</option>
                        <option>Transfer BCA</option>
                    </select>
                </div>
            </div>

            <button class="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-4 text-xs font-bold text-white shadow-sm" type="button">
                <RotateCcw class="size-3.5" />
                Proses Refund Sekarang
            </button>
        </section>
    </div>
</template>
