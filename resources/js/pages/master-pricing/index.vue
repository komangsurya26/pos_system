<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue';
import { posTicketDummy } from '@/data/posTicketDummy';
import { Plus, Save, SlidersHorizontal } from 'lucide-vue-next';
import { formatRupiah } from '@/utils/currency';

const ticketPrices = [
    { title: 'Kategori WNI', regular: 100000, group: 85000 },
    { title: 'Kategori WNA', regular: 200000, group: 180000 },
    { title: 'Kategori WNA KITAS', regular: 150000, group: 135000 },
];
</script>

<template>
    <PageHeader
        title="Master Data & Parameter Harga"
        subtitle="Kelola tarif WNI/WNA/KITAS, diskon rombongan, add-ons, dan metode pembayaran."
    />

    <div class="grid max-w-full gap-3 p-3 sm:gap-4 sm:p-4 xl:gap-5">
        <section class="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 xl:p-5">
            <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div class="min-w-0">
                    <h3 class="truncate text-sm font-bold text-slate-900 sm:text-base">Setting Harga Tiket Pengunjung</h3>
                    <p class="text-xs text-slate-500">Konfigurasi tarif regular & rombongan WNI, WNA, KITAS</p>
                </div>
                <button class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white shadow-sm sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-2" type="button">
                    <Save class="size-3.5" />
                    <span class="hidden sm:inline">Simpan</span>
                </button>
            </div>

            <div class="grid gap-3 md:grid-cols-3">
                <article v-for="price in ticketPrices" :key="price.title" class="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
                    <h4 class="mb-3 text-sm font-bold text-slate-900">{{ price.title }}</h4>
                    <label class="mb-1 block text-xs font-semibold text-slate-500">Harga Regular (Rp)</label>
                    <input class="w-full rounded-lg border border-slate-300 px-3 py-2 text-base font-bold text-slate-900 outline-none" :value="price.regular" type="text">
                    <label class="mb-1 mt-3 block text-xs font-semibold text-slate-500">Harga Rombongan (Rp)</label>
                    <input class="w-full rounded-lg border border-slate-300 px-3 py-2 text-base font-bold text-slate-900 outline-none" :value="price.group" type="text">
                </article>
            </div>
        </section>

        <section class="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 xl:p-5">
            <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <h3 class="min-w-0 truncate text-sm font-bold text-slate-900 sm:text-base">Daftar Aktivitas Add-Ons</h3>
                <button class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white shadow-sm sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-2" type="button">
                    <Plus class="size-3.5" />
                    <span class="hidden sm:inline">Tambah Add-Ons</span>
                </button>
            </div>
            <div class="w-full max-w-full overflow-x-auto">
                <table class="w-full min-w-[42rem] divide-y divide-slate-100 text-xs">
                    <thead class="bg-slate-50 text-left text-slate-500">
                        <tr>
                            <th class="px-3 py-2.5 font-semibold">Nama Add-Ons</th>
                            <th class="px-3 py-2.5 font-semibold">Kategori</th>
                            <th class="px-3 py-2.5 font-semibold">Harga WNI</th>
                            <th class="px-3 py-2.5 font-semibold">Harga WNA</th>
                            <th class="px-3 py-2.5 text-right font-semibold">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <tr v-for="addOn in posTicketDummy.addOns" :key="addOn.id">
                            <td class="px-3 py-3 font-semibold text-slate-900">{{ addOn.name }}</td>
                            <td class="px-3 py-3 text-slate-700">{{ addOn.category }}</td>
                            <td class="px-3 py-3 text-slate-700">{{ formatRupiah(addOn.price) }}</td>
                            <td class="px-3 py-3 text-slate-700">{{ formatRupiah(Math.round(addOn.price * 1.5)) }}</td>
                            <td class="px-3 py-3 text-right">
                                <button class="inline-flex size-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-semibold text-emerald-700 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5" type="button">
                                    <SlidersHorizontal class="size-3.5" />
                                    <span class="hidden sm:inline">Edit</span>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>
