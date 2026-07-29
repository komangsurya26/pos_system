<script setup lang="ts">
import { computed, inject, type Ref } from 'vue';
import { Bell, Menu, ReceiptText } from 'lucide-vue-next';

defineProps<{
    title: string;
    subtitle: string;
}>();

const isDesktop = inject<Ref<boolean>>('isDesktop');
const toggleSidebar = inject<() => void>('toggleSidebar');
const showSidebarToggle = computed(() => !(isDesktop?.value ?? true));

function handleToggleSidebar() {
    toggleSidebar?.();
}
</script>

<template>
    <div>
        <section class="fixed inset-x-0 top-10 z-40 flex min-h-14 max-w-full items-center gap-2 border-b border-slate-200 bg-white px-3 py-2.5 shadow-sm lg:left-60 sm:gap-3 sm:px-4 xl:px-5">
            <button v-if="showSidebarToggle" class="text-slate-500 transition-colors hover:text-slate-900" type="button" aria-label="Toggle sidebar" @click="handleToggleSidebar">
                <Menu class="size-5" />
            </button>
            <div class="min-w-0 flex-1">
                <h1 class="truncate text-[17px] font-bold leading-tight text-slate-900">{{ title }}</h1>
                <p class="truncate text-[11px] text-slate-500">{{ subtitle }}</p>
            </div>
            <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <RouterLink :to="{ name: 'pos-ticket' }" class="hidden items-center justify-center rounded-lg bg-emerald-600 text-xs font-semibold text-white shadow-sm lg:inline-flex lg:px-3 lg:py-2">
                    <ReceiptText class="size-3.5 sm:mr-1.5" />
                    <span>POS Kasir Tiket</span>
                </RouterLink>
                <div class="hidden rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-end space-y-0.5 sm:block">
                    <strong class="block text-[11px] font-semibold leading-none text-slate-700">21.33.16 WIB</strong>
                    <span class="block text-[10px] text-slate-500">28 Jul 2026</span>
                </div>
                <button class="relative text-slate-500" type="button" aria-label="Notifikasi">
                    <Bell class="size-5" />
                    <span class="absolute -right-1 top-0 size-2 rounded-full bg-rose-500"></span>
                </button>
            </div>
        </section>
        <div class="h-14"></div>
    </div>
</template>
