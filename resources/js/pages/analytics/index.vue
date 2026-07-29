<script setup lang="ts">
import type { ApexOptions } from 'apexcharts';
import VueApexCharts from 'vue3-apexcharts';
import PageHeader from '@/components/layout/PageHeader.vue';

const visitorSeries = [
    {
        name: 'Pengunjung',
        data: [17, 5, 3],
    },
];

const visitorOptions: ApexOptions = {
    chart: {
        fontFamily: 'inherit',
        toolbar: { show: false },
    },
    colors: ['#22c55e', '#3b82f6', '#eab308'],
    dataLabels: { enabled: false },
    grid: {
        borderColor: '#e2e8f0',
        strokeDashArray: 4,
    },
    legend: { show: false },
    plotOptions: {
        bar: {
            borderRadius: 6,
            columnWidth: '48%',
            distributed: true,
        },
    },
    xaxis: {
        categories: ['WNI', 'WNA', 'KITAS'],
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { style: { colors: '#64748b', fontSize: '11px' } },
    },
    yaxis: {
        labels: { style: { colors: '#94a3b8', fontSize: '11px' } },
    },
};

const addOnSeries = [
    {
        name: 'Terjual',
        data: [7, 3, 2, 1],
    },
];

const addOnOptions: ApexOptions = {
    chart: {
        fontFamily: 'inherit',
        toolbar: { show: false },
    },
    colors: ['#22c55e'],
    dataLabels: { enabled: false },
    grid: {
        borderColor: '#e2e8f0',
        strokeDashArray: 4,
    },
    plotOptions: {
        bar: {
            barHeight: '48%',
            borderRadius: 6,
            horizontal: true,
        },
    },
    xaxis: {
        categories: ['Beri Makan Jerapah', 'Bathing Elephant', 'Beri Makan Monyet', 'Tour Guide Personal'],
        labels: { style: { colors: '#94a3b8', fontSize: '11px' } },
    },
    yaxis: {
        labels: {
            maxWidth: 150,
            style: { colors: '#64748b', fontSize: '11px' },
        },
    },
};

const paymentSeries = [1175000, 1110000, 1610000];

const paymentOptions: ApexOptions = {
    chart: {
        fontFamily: 'inherit',
    },
    colors: ['#10b981', '#38bdf8', '#2563eb'],
    dataLabels: { enabled: false },
    labels: ['Cash', 'Transfer BCA', 'QRIS'],
    legend: {
        fontSize: '11px',
        markers: { size: 8 },
        position: 'bottom',
    },
    plotOptions: {
        pie: {
            donut: {
                size: '68%',
                labels: {
                    show: true,
                    total: {
                        show: true,
                        label: 'Total',
                        formatter: () => 'Rp 3.895.000',
                    },
                },
            },
        },
    },
    stroke: {
        colors: ['#ffffff'],
        width: 3,
    },
};
</script>

<template>
    <PageHeader
        title="Laporan & Analytics Real-time"
        subtitle="Statistik pengunjung, penjualan add-ons, dan metode pembayaran."
    />

    <div class="grid gap-4 p-4 xl:gap-5">
        <section class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:p-5">
            <div class="grid items-end gap-3 md:grid-cols-[minmax(0,1fr)_7rem_7rem_auto]">
                <div>
                    <label class="mb-1 block text-xs font-bold text-slate-700">Tipe Laporan</label>
                    <select class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700">
                        <option>Pertumbuhan (Bulan/Tahun)</option>
                    </select>
                </div>
                <div>
                    <label class="mb-1 block text-xs font-bold text-slate-700">Periode</label>
                    <select class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700"><option>01</option></select>
                </div>
                <div>
                    <label class="mb-1 block text-xs font-bold text-slate-700">Tahun</label>
                    <select class="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-700"><option>2026</option></select>
                </div>
                <div>
                    <button class="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm" type="button">Tampilkan</button>
                </div>
            </div>
        </section>

        <section class="grid gap-4 xl:grid-cols-2">
            <article class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:p-5">
                <div class="mb-3 flex items-center justify-between gap-3">
                    <h3 class="text-base font-bold text-slate-900">1. Pengunjung (WNI, WNA, KITAS)</h3>
                    <span class="rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700">25 visitor</span>
                </div>
                <VueApexCharts type="bar" height="230" :options="visitorOptions" :series="visitorSeries" />
            </article>

            <article class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:p-5">
                <div class="mb-3 flex items-center justify-between gap-3">
                    <h3 class="text-base font-bold text-slate-900">2. Penjualan Add-Ons</h3>
                    <span class="rounded-md bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-700">13 aktivitas</span>
                </div>
                <VueApexCharts type="bar" height="230" :options="addOnOptions" :series="addOnSeries" />
            </article>

            <article class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:col-span-2 xl:p-5">
                <h3 class="mb-3 text-base font-bold text-slate-900">3. Metode Pembayaran</h3>
                <div class="grid items-center gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
                    <VueApexCharts type="donut" height="250" :options="paymentOptions" :series="paymentSeries" />
                    <div class="grid gap-3 md:grid-cols-3 lg:grid-cols-1">
                        <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700">Cash <strong class="float-right">{{ 'Rp 1.175.000' }}</strong></div>
                        <div class="rounded-xl border border-sky-200 bg-sky-50 p-3 text-xs text-sky-700">Transfer BCA <strong class="float-right">{{ 'Rp 1.110.000' }}</strong></div>
                        <div class="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs text-blue-700">QRIS <strong class="float-right">{{ 'Rp 1.610.000' }}</strong></div>
                    </div>
                </div>
            </article>
        </section>
    </div>
</template>
