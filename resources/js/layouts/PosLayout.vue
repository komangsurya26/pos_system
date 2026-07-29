<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, ref } from 'vue';
import AppContextBar from '@/components/layout/AppContextBar.vue';
import PosSidebar from '@/components/layout/PosSidebar.vue';
import { posTicketDummy } from '@/data/posTicketDummy';
import { sidebarItems } from '@/data/uiState';

const isSidebarVisible = ref(true);
const isDesktop = ref(true);
let desktopQuery: MediaQueryList | null = null;

function toggleSidebar() {
    isSidebarVisible.value = !isSidebarVisible.value;
}

provide('isDesktop', isDesktop);
provide('toggleSidebar', toggleSidebar);

function closeSidebar() {
    isSidebarVisible.value = false;
}

function updateViewport() {
    isDesktop.value = desktopQuery?.matches ?? false;
    isSidebarVisible.value = isDesktop.value;
}

onMounted(() => {
    desktopQuery = window.matchMedia('(min-width: 1024px)');
    updateViewport();
    desktopQuery.addEventListener('change', updateViewport);
});

onBeforeUnmount(() => {
    desktopQuery?.removeEventListener('change', updateViewport);
});
</script>

<template>
    <div class="min-h-screen overflow-x-clip bg-slate-100 text-slate-800">
        <AppContextBar :payload="posTicketDummy" />

        <div class="flex items-stretch pt-12">
            <PosSidebar :payload="posTicketDummy" :items="sidebarItems" :is-visible="isSidebarVisible" @close="closeSidebar" />

            <main class="min-w-0 flex-1 lg:pl-60">
                <RouterView />
            </main>
        </div>
    </div>
</template>
