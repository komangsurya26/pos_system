<script setup lang="ts">
import type { AddOnProduct } from "@/types/pos";
import { formatRupiah } from "@/utils/currency";
import { RotateCcw } from "lucide-vue-next";

defineProps<{
    addOns: AddOnProduct[];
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
                    class="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white sm:size-8"
                    >2</span
                >
                <h2 class="truncate text-sm font-bold text-slate-900 sm:text-base">
                    Pilih Add-Ons (Pidding, Paket & Layanan)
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

        <div class="grid gap-3 pt-4 md:grid-cols-2">
            <div
                v-for="addOn in addOns"
                :key="addOn.id"
                class="min-w-0 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4"
            >
                <div class="grid min-w-0 gap-3">
                    <div class="min-w-0 flex-1">
                        <strong
                            class="block text-sm font-bold leading-tight text-slate-900 sm:truncate"
                            >{{ addOn.name }}</strong
                        >
                        <span class="mt-1 block text-xs text-slate-500"
                            >{{ formatRupiah(addOn.price) }} / unit</span
                        >
                        <small
                            class="mt-2 inline-flex rounded-md bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-600"
                            >{{ addOn.category }}</small
                        >
                    </div>
                    <div class="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-2">
                        <button
                            class="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700"
                            type="button"
                            @click="emit('updateQuantity', addOn.id, addOn.quantity - 1)"
                        >
                            -
                        </button>
                        <input
                            class="h-10 min-w-0 rounded-lg border border-slate-300 bg-white px-2 text-center text-base font-bold text-slate-900 outline-none"
                            type="number"
                            min="0"
                            inputmode="numeric"
                            :value="addOn.quantity"
                            @input="emit('updateQuantity', addOn.id, parseQuantity($event))"
                        >
                        <button
                            class="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-slate-700"
                            type="button"
                            @click="emit('updateQuantity', addOn.id, addOn.quantity + 1)"
                        >
                            +
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </article>
</template>
