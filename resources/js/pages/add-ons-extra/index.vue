<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue';
import { posTicketDummy } from '@/data/posTicketDummy';
import { Search } from 'lucide-vue-next';
import { formatRupiah } from '@/utils/currency';
</script>

<template>
    <PageHeader
        title="Tambah Add-Ons Pengunjung Exist (Tanpa Tiket Baru)"
        subtitle="Pengunjung di dalam wahana yang ingin membeli aktivitas pidding / paket tambahan."
    />

    <div class="grid gap-4 p-4 xl:gap-5">
        <section class="w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:p-5">
            <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                    <h3 class="text-base font-bold text-slate-900">Cari Transaksi Pengunjung Existing</h3>
                    <p class="text-xs text-slate-500">Cari transaksi yang sudah ada untuk menambahkan add-ons.</p>
                </div>
            </div>
            <div class="relative">
                <Search class="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input class="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-base outline-none placeholder:text-slate-400" placeholder="Cari No Transaksi / Nama Pengunjung..." type="search">
            </div>

            <h3 class="mt-4 text-base font-bold text-slate-900">Pilih Tambahan Add-Ons Wahana:</h3>
            <div class="mt-3 grid gap-3">
                <article v-for="addOn in posTicketDummy.addOns" :key="addOn.id" class="grid grid-cols-[minmax(0,1fr)_6rem_6rem] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <div class="min-w-0">
                        <strong class="block truncate text-sm font-bold text-slate-900">{{ addOn.name }}</strong>
                        <span class="block text-xs text-slate-500">{{ formatRupiah(addOn.price) }} / unit</span>
                        <small class="inline-flex rounded-md bg-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-600">{{ addOn.category }}</small>
                    </div>
                    <input class="rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-base font-bold text-slate-900 outline-none" value="0" type="number" min="0" inputmode="numeric">
                    <strong class="text-right text-xs text-slate-900">{{ formatRupiah(0) }}</strong>
                </article>
            </div>

            <div class="mt-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <span class="font-semibold">Total Pembayaran Tambahan:</span>
                <strong class="font-bold text-emerald-600">{{ formatRupiah(0) }}</strong>
            </div>
        </section>
    </div>
</template>
