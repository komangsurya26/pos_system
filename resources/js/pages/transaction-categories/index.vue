<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue';
import { Plus } from 'lucide-vue-next';

const incomeCategories = ['Penjualan Tiket', 'Penjualan Add-Ons', 'Pemasukan Lainnya'];
const expenseCategories = ['Pakan Hewan', 'Perawatan Hewan', 'Gaji Karyawan', 'Listrik & Air', 'Pengeluaran Lainnya'];
</script>

<template>
    <PageHeader
        title="Manajemen Kategori Transaksi Operasional"
        subtitle="Kelola kategori pemasukan dan pengeluaran untuk transaksi keuangan."
    />

    <div class="grid gap-4 p-4 xl:gap-5">
        <section class="w-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:p-5">
            <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                    <h3 class="text-base font-bold text-slate-900">Manajemen Kategori Transaksi Operasional</h3>
                    <p class="text-xs text-slate-500">Kelola kategori pemasukan dan pengeluaran untuk transaksi keuangan</p>
                </div>
                <button class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm" type="button">
                    <Plus class="size-3.5" />
                    Tambah Kategori
                </button>
            </div>

            <div class="grid gap-4 md:grid-cols-2">
                <div>
                    <h4 class="mb-3 text-base font-bold text-emerald-600">Pemasukan (Income)</h4>
                    <article v-for="category in incomeCategories" :key="category" class="mb-2 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5">
                        <span class="text-xs font-semibold text-slate-700">{{ category }}</span>
                        <button class="rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700" type="button">Edit</button>
                    </article>
                </div>
                <div>
                    <h4 class="mb-3 text-base font-bold text-rose-600">Pengeluaran (Expense)</h4>
                    <article v-for="category in expenseCategories" :key="category" class="mb-2 flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5">
                        <span class="text-xs font-semibold text-slate-700">{{ category }}</span>
                        <button class="rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700" type="button">Edit</button>
                    </article>
                </div>
            </div>
        </section>
    </div>
</template>
