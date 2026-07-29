<script setup lang="ts">
import type { TicketCategory } from "@/types/pos";
import { formatRupiah } from "@/utils/currency";
import { RotateCcw } from "lucide-vue-next";

defineProps<{
    tickets: TicketCategory[];
    ticketSubtotal: number;
    totalVisitors: number;
}>();

const emit = defineEmits<{
    updateQuantity: [id: string, quantity: number];
    resetQuantities: [];
}>();

function parseQuantity(event: Event) {
    return Number((event.target as HTMLInputElement).value);
}
</script>

<template>
    <article
        class="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 xl:p-5"
    >
        <div
            class="flex items-center justify-between gap-3 border-b border-slate-100 pb-3"
        >
            <div class="flex min-w-0 items-center gap-2 sm:gap-3">
                <span
                    class="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white sm:size-8"
                    >1</span
                >
                <h2 class="truncate text-sm font-bold text-slate-900 sm:text-base">
                    Kategori Pengunjung
                </h2>
            </div>
            <button
                class="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-900 text-xs font-bold text-white sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5"
                type="button"
                @click="emit('resetQuantities')"
            >
                <RotateCcw class="size-3.5" />
                <span class="hidden sm:inline">Reset</span>
            </button>
        </div>

        <div class="grid gap-3 pt-4 md:grid-cols-3">
            <div
                v-for="ticket in tickets"
                :key="ticket.id"
                class="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4"
            >
                <div class="flex items-start justify-between gap-2">
                    <strong
                        class="min-w-0 flex-1 truncate text-sm font-bold leading-tight text-slate-900"
                        :title="ticket.name"
                        >{{ ticket.name }}</strong
                    >
                    <span class="shrink-0 text-xs text-slate-500">{{
                        formatRupiah(ticket.price)
                    }}</span>
                </div>
                <div
                    class="mt-3 grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] gap-2"
                >
                    <button
                        class="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700"
                        type="button"
                        @click="emit('updateQuantity', ticket.id, ticket.quantity - 1)"
                    >
                        -
                    </button>
                    <input
                        class="h-10 min-w-0 rounded-lg border border-slate-300 bg-white px-3 text-center text-base font-bold text-slate-900 outline-none"
                        type="number"
                        min="0"
                        inputmode="numeric"
                        :value="ticket.quantity"
                        @input="emit('updateQuantity', ticket.id, parseQuantity($event))"
                    >
                    <button
                        class="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700"
                        type="button"
                        @click="emit('updateQuantity', ticket.id, ticket.quantity + 1)"
                    >
                        +
                    </button>
                </div>
                <p class="mt-3 text-right text-xs text-slate-500">
                    Subtotal:
                    <strong class="text-slate-900">{{
                        formatRupiah(ticket.quantity * ticket.price)
                    }}</strong>
                </p>
            </div>
        </div>

        <div
            class="mt-4 flex min-w-0 flex-col gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-3 text-xs text-emerald-800 sm:px-4 sm:text-sm md:flex-row md:items-center md:justify-between"
        >
            <strong class="truncate">Total Pengunjung: {{ totalVisitors }} Orang</strong>
            <strong class="truncate">Subtotal Tiket: {{ formatRupiah(ticketSubtotal) }}</strong>
        </div>
    </article>
</template>
