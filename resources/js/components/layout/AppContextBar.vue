<script setup lang="ts">
import { Building2, UserCog } from 'lucide-vue-next';
import type { PosTicketPayload } from '@/types/pos';

defineProps<{
    payload: PosTicketPayload;
}>();
</script>

<template>
    <header class="fixed inset-x-0 top-0 z-50 flex h-10 max-w-full items-center justify-start gap-2 overflow-x-auto border-b border-slate-700 bg-slate-950 px-3 text-[11px] text-slate-100 sm:justify-end sm:px-4">
        <label class="inline-flex shrink-0 items-center font-semibold">
            <Building2 class="mr-1 inline size-3.5" />
            Tenant:
        </label>
        <select class="h-7 w-40 shrink-0 rounded-md border border-slate-700 bg-slate-900 px-2 text-[11px] font-semibold text-slate-100 sm:w-56 sm:px-2.5" :value="payload.tenant.id">
            <option v-for="tenant in payload.tenants" :key="tenant.id" :value="tenant.id">
                {{ tenant.name }} ({{ tenant.code }})
            </option>
        </select>

        <label class="inline-flex shrink-0 items-center font-semibold">
            <UserCog class="mr-1 inline size-3.5" />
            Simulasi Role:
        </label>
        <select class="h-7 w-44 shrink-0 rounded-md border border-slate-700 bg-slate-900 px-2 text-[11px] font-semibold text-amber-300 sm:w-60 sm:px-2.5" :value="payload.simulatedRole.id">
            <option v-for="role in payload.roles" :key="role.id" :value="role.id">
                {{ role.name }} ({{ role.scope }})
            </option>
        </select>
    </header>
</template>
