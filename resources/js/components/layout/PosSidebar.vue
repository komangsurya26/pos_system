<script setup lang="ts">
import {
    CalendarCheck,
    ChartBar,
    LayoutDashboard,
    LogOut,
    PlusSquare,
    ReceiptText,
    RotateCcw,
    SlidersHorizontal,
    Tags,
    Ticket,
    TreePine,
    Users,
    Wallet,
    X,
    type LucideIcon,
} from 'lucide-vue-next';
import type { PosTicketPayload, SidebarNavigationItem } from '@/types/pos';

defineProps<{
    payload: PosTicketPayload;
    items: SidebarNavigationItem[];
    isVisible: boolean;
}>();

const emit = defineEmits<{
    close: [];
}>();

const itemIcons: Record<string, LucideIcon> = {
    'dashboard': LayoutDashboard,
    'pos-ticket': Ticket,
    'add-ons-extra': PlusSquare,
    'booking-check-in': CalendarCheck,
    'refund': RotateCcw,
    'finance': Wallet,
    'analytics': ChartBar,
    'master-pricing': SlidersHorizontal,
    'users': Users,
    'transaction-categories': Tags,
};

function requestClose() {
    emit('close');
}
</script>

<template>
    <div>
        <div
            v-if="isVisible"
            class="fixed inset-x-0 bottom-0 top-10 z-40 cursor-default lg:hidden"
            role="button"
            tabindex="0"
            aria-label="Tutup sidebar"
            @click="requestClose"
            @keydown.enter="requestClose"
            @keydown.space.prevent="requestClose"
        ></div>

        <aside
            class="fixed left-0 top-10 z-50 h-[calc(100vh-2.5rem)] w-60 shrink-0 overflow-hidden bg-slate-950 text-slate-100 shadow-2xl transition-transform duration-300 ease-in-out lg:translate-x-0 lg:shadow-none"
            :class="isVisible ? 'translate-x-0' : 'pointer-events-none -translate-x-full lg:pointer-events-auto'"
        >
            <div class="flex h-full w-60 flex-col">
                <div class="flex items-center gap-2 border-b border-slate-800 px-3 py-2.5">
                    <span class="inline-flex size-9 items-center justify-center rounded-lg bg-emerald-600 text-[11px] font-bold text-white">
                        <TreePine class="size-5" />
                    </span>
                    <div class="min-w-0">
                        <h1 class="truncate text-xs font-bold">{{ payload.tenant.name }}</h1>
                        <p class="truncate text-[11px] text-slate-400">{{ payload.simulatedRole.name }}</p>
                    </div>
                    <button class="ml-auto inline-flex size-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white lg:hidden" type="button" aria-label="Tutup sidebar" @click="requestClose">
                        <X class="size-4" />
                    </button>
                </div>

                <nav class="grid gap-1 overflow-auto px-2.5 py-2.5">
                    <RouterLink
                        v-for="item in items"
                        :key="item.name"
                        :to="{ name: item.routeName }"
                        class="flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] font-semibold text-slate-300 hover:bg-emerald-600 hover:text-white"
                        active-class="bg-emerald-600 text-white shadow-sm"
                        @click="requestClose"
                    >
                        <component :is="itemIcons[item.routeName] ?? ReceiptText" class="size-4 shrink-0" />
                        <span>{{ item.name }}</span>
                    </RouterLink>
                </nav>

                <div class="mt-auto flex items-center gap-2 border-t border-slate-800 px-3 py-2.5">
                    <span class="inline-flex size-7 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">BS</span>
                    <div class="min-w-0 flex-1">
                        <strong class="block text-[11px]">Budi Santoso</strong>
                        <small class="block truncate text-[10px] text-slate-400">budi@ragunan.com</small>
                    </div>
                    <button class="text-slate-400" type="button" aria-label="Keluar">
                        <LogOut class="size-4" />
                    </button>
                </div>
            </div>
        </aside>
    </div>
</template>
