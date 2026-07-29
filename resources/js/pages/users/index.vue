<script setup lang="ts">
import PageHeader from '@/components/layout/PageHeader.vue';
import { Plus, UserCog } from 'lucide-vue-next';

const users = [
    { name: 'Budi Santoso', email: 'budi@ragunan.com', role: 'Staff Lobby / Kasir', tone: 'warning' },
    { name: 'Siti Rahmawati', email: 'siti.finance@ragunan.com', role: 'Staff Finance', tone: 'purple' },
];
</script>

<template>
    <PageHeader
        title="Manajemen User & Hak Akses (Permissions)"
        subtitle="Kelola akun staff lobby, finance, operasional beserta role permission."
    />

    <div class="grid gap-4 p-4 xl:gap-5">
        <section class="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm xl:p-5">
            <div class="mb-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div class="min-w-0">
                    <h3 class="text-base font-bold text-slate-900">Daftar Akun User & Role Staff</h3>
                    <p class="text-xs text-slate-500">Atur hak akses ke modul Tiket, Add-Ons, Booking, Payment, Refund, dan Keuangan</p>
                </div>
                <button class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white shadow-sm sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-2" type="button">
                    <Plus class="size-3.5" />
                    <span class="hidden sm:inline">Tambah User Staff</span>
                </button>
            </div>
            <div class="w-full max-w-full overflow-x-auto">
                <table class="w-full min-w-[58rem] divide-y divide-slate-100 text-xs">
                    <thead class="bg-slate-50 text-left text-slate-500">
                        <tr>
                            <th class="min-w-48 whitespace-nowrap px-4 py-2.5 font-semibold">Nama User</th>
                            <th class="min-w-64 whitespace-nowrap px-4 py-2.5 font-semibold">Email</th>
                            <th class="min-w-56 whitespace-nowrap px-4 py-2.5 font-semibold">Role</th>
                            <th class="min-w-32 whitespace-nowrap px-4 py-2.5 font-semibold">Status</th>
                            <th class="min-w-40 whitespace-nowrap px-4 py-2.5 text-right font-semibold">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <tr v-for="user in users" :key="user.email">
                            <td class="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{{ user.name }}</td>
                            <td class="whitespace-nowrap px-4 py-3 text-slate-500">{{ user.email }}</td>
                            <td class="whitespace-nowrap px-4 py-3"><span :class="['rounded-md px-2 py-1 text-[11px] font-bold', user.tone === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700']">{{ user.role }}</span></td>
                            <td class="whitespace-nowrap px-4 py-3"><span class="rounded-md bg-emerald-100 px-2 py-1 text-[11px] font-bold text-emerald-700">Aktif</span></td>
                            <td class="whitespace-nowrap px-4 py-3 text-right">
                                <button class="inline-flex size-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-semibold text-emerald-700 sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5" type="button">
                                    <UserCog class="size-3.5" />
                                    <span class="hidden sm:inline">Edit Role</span>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>
