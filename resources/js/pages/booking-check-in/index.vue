<script setup lang="ts">
import PageHeader from "@/components/layout/PageHeader.vue";
import { CalendarCheck, Plus, Search, Ticket } from "lucide-vue-next";
import { formatRupiah } from "@/utils/currency";

const bookings = [
    {
        code: "BK-20260126-0001",
        name: "Budi Santoso",
        phone: "081234567890",
        date: "2026-02-01",
        time: "10:00 WIB",
        visitors: "5 WNI, 2 WNA, 1 KITAS",
        total: 1050000,
        deposit: 350000,
        status: "Booking DP",
    },
    {
        code: "BK-20260126-0002",
        name: "Siti Rahayu",
        phone: "081987654321",
        date: "2026-02-01",
        time: "11:00 WIB",
        visitors: "4 WNI, 1 WNA, 0 KITAS",
        total: 705000,
        deposit: 250000,
        status: "Booking DP",
    },
    {
        code: "BK-20260126-0003",
        name: "Lisa Tan (Group Tour)",
        phone: "081122334455",
        date: "2026-02-03",
        time: "09:00 WIB",
        visitors: "12 WNI, 0 WNA, 0 KITAS",
        total: 1020000,
        deposit: 500000,
        status: "Completed",
    },
];
</script>

<template>
    <PageHeader
        title="Manajemen Booking & DP (Check-In)"
        subtitle="Kelola pemesanan tanggal awal, DP minimal 30%, dan penyesuaian aktual saat kedatangan."
    />

    <div class="grid max-w-full gap-3 p-3 sm:gap-4 sm:p-4 xl:gap-5">
        <div class="flex max-w-full flex-wrap items-center gap-2 sm:gap-3">
            <div class="relative min-w-0 flex-1 sm:w-80 sm:flex-none">
                <Search
                    class="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                />
                <input
                    class="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-base outline-none placeholder:text-slate-400"
                    placeholder="Cari No. Booking / Nama..."
                    type="search"
                />
            </div>
            <button
                class="ml-auto inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white shadow-sm sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-2"
                type="button"
            >
                <Plus class="size-3.5" />
                <span class="hidden sm:inline">Buat Booking Baru (DP)</span>
            </button>
        </div>

        <section class="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div class="w-full max-w-full overflow-x-auto">
                <table class="w-full min-w-[68rem] divide-y divide-slate-100 text-xs">
                    <thead class="bg-slate-50 text-left text-slate-500">
                        <tr>
                            <th class="min-w-40 whitespace-nowrap px-4 py-2.5 font-semibold">
                                No. Booking
                            </th>
                            <th class="min-w-48 whitespace-nowrap px-4 py-2.5 font-semibold">
                                Nama Pengunjung
                            </th>
                            <th class="min-w-40 whitespace-nowrap px-4 py-2.5 font-semibold">
                                Jadwal Kunjungan
                            </th>
                            <th class="min-w-44 whitespace-nowrap px-4 py-2.5 font-semibold">
                                Estimasi Pengunjung
                            </th>
                            <th class="min-w-36 whitespace-nowrap px-4 py-2.5 font-semibold">
                                Total Estimasi
                            </th>
                            <th class="min-w-32 whitespace-nowrap px-4 py-2.5 font-semibold">
                                DP Dibayar
                            </th>
                            <th class="min-w-28 whitespace-nowrap px-4 py-2.5 font-semibold">Status</th>
                            <th class="min-w-32 whitespace-nowrap px-4 py-2.5 text-right font-semibold">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <tr v-for="booking in bookings" :key="booking.code">
                            <td class="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                                {{ booking.code }}
                            </td>
                            <td class="whitespace-nowrap px-4 py-3S">
                                <strong
                                    class="block font-semibold text-slate-900"
                                    >{{ booking.name }}</strong
                                >
                                <small
                                    class="block text-[11px] text-slate-500"
                                    >{{ booking.phone }}</small
                                >
                            </td>
                            <td class="whitespace-nowrap px-4 py-3">
                                <strong
                                    class="block font-semibold text-slate-700"
                                    >{{ booking.date }}</strong
                                >
                                <small
                                    class="block text-[11px] text-slate-500"
                                    >{{ booking.time }}</small
                                >
                            </td>
                            <td class="whitespace-nowrap px-4 py-3 text-slate-700">
                                {{ booking.visitors }}
                            </td>
                            <td class="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                                {{ formatRupiah(booking.total) }}
                            </td>
                            <td
                                class="whitespace-nowrap px-4 py-3 font-semibold text-emerald-600"
                            >
                                {{ formatRupiah(booking.deposit) }}
                            </td>
                            <td class="whitespace-nowrap px-4 py-3">
                                <span
                                    :class="[
                                        'rounded-md px-2 py-1 text-[11px] font-bold',
                                        booking.status === 'Completed'
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-amber-100 text-amber-700',
                                    ]"
                                >
                                    {{ booking.status }}
                                </span>
                            </td>
                            <td class="whitespace-nowrap px-4 py-3 text-right">
                                <button
                                    v-if="booking.status !== 'Completed'"
                                    class="inline-flex size-8 items-center justify-center rounded-lg bg-amber-500 text-xs font-bold text-white sm:h-auto sm:w-auto sm:gap-1 sm:px-2.5 sm:py-1.5"
                                    type="button"
                                >
                                    <CalendarCheck class="size-3.5 shrink-0" />
                                    <span class="hidden sm:inline">Check-In</span>
                                </button>
                                <button
                                    v-else
                                    class="inline-flex size-8 items-center justify-center rounded-lg border border-slate-200 text-xs font-semibold text-slate-500 sm:h-auto sm:w-auto sm:gap-1 sm:px-2.5 sm:py-1.5"
                                    type="button"
                                >
                                    <Ticket class="size-3.5 shrink-0" />
                                    <span class="hidden sm:inline">Detail</span>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>
