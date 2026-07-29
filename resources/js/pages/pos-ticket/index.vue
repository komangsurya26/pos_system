<script setup lang="ts">
import { computed, reactive } from 'vue';
import PageHeader from '@/components/layout/PageHeader.vue';
import TicketCategorySection from '@/components/pos-ticket/TicketCategorySection.vue';
import AddOnSection from '@/components/pos-ticket/AddOnSection.vue';
import PaymentSummary from '@/components/pos-ticket/PaymentSummary.vue';
import { posTicketDummy } from '@/data/posTicketDummy';
import {
    getAddOnLineItems,
    getTicketLineItems,
    sumPayments,
    sumSubtotal,
    sumVisitors,
} from '@/utils/transaction';

const posPayload = reactive({
    ...posTicketDummy,
    ticketCategories: posTicketDummy.ticketCategories.map((ticket) => ({ ...ticket })),
    addOns: posTicketDummy.addOns.map((addOn) => ({ ...addOn })),
    paymentMethods: posTicketDummy.paymentMethods.map((method) => ({ ...method })),
});

const ticketLineItems = computed(() => getTicketLineItems(posPayload.ticketCategories));
const addOnLineItems = computed(() => getAddOnLineItems(posPayload.addOns));
const lineItems = computed(() => [...ticketLineItems.value, ...addOnLineItems.value]);
const ticketSubtotal = computed(() => sumSubtotal(ticketLineItems.value));
const addOnSubtotal = computed(() => sumSubtotal(addOnLineItems.value));
const subtotal = computed(() => ticketSubtotal.value + addOnSubtotal.value);
const grandTotal = computed(() => subtotal.value);
const paidDeposit = computed(() => posPayload.bookingDeposit.paidAmount);
const remainingPayment = computed(() => Math.max(grandTotal.value - paidDeposit.value, 0));
const totalPaid = computed(() => sumPayments(posPayload.paymentMethods));
const totalVisitors = computed(() => sumVisitors(posPayload.ticketCategories));

function normalizeQuantity(quantity: number) {
    return Number.isFinite(quantity) ? Math.max(Math.floor(quantity), 0) : 0;
}

function updateTicketQuantity(id: string, quantity: number) {
    const ticket = posPayload.ticketCategories.find((item) => item.id === id);

    if (ticket) {
        ticket.quantity = normalizeQuantity(quantity);
    }
}

function updateAddOnQuantity(id: string, quantity: number) {
    const addOn = posPayload.addOns.find((item) => item.id === id);

    if (addOn) {
        addOn.quantity = normalizeQuantity(quantity);
    }
}

function resetTicketQuantities() {
    posPayload.ticketCategories.forEach((ticket) => {
        ticket.quantity = 0;
    });
}

function resetAddOnQuantities() {
    posPayload.addOns.forEach((addOn) => {
        addOn.quantity = 0;
    });
}
</script>

<template>
    <PageHeader
        title="POS Penjualan Tiket & Add-Ons"
        subtitle="Input transaksi pengunjung harian (&lt; 2 menit per transaksi)"
    />

    <div class="max-w-full p-3 sm:p-4 xl:p-5">
        <div class="grid max-w-full items-start gap-3 sm:gap-4 xl:grid-cols-[minmax(0,1fr)_26rem]">
            <section class="grid min-w-0 gap-3 sm:gap-4">
                <TicketCategorySection
                    :tickets="posPayload.ticketCategories"
                    :ticket-subtotal="ticketSubtotal"
                    :total-visitors="totalVisitors"
                    @update-quantity="updateTicketQuantity"
                    @reset-quantities="resetTicketQuantities"
                />
                <AddOnSection
                    :add-ons="posPayload.addOns"
                    @update-quantity="updateAddOnQuantity"
                    @reset-quantities="resetAddOnQuantities"
                />
            </section>

            <PaymentSummary
                :payload="posPayload"
                :line-items="lineItems"
                :payment-methods="posPayload.paymentMethods"
                :subtotal="subtotal"
                :grand-total="grandTotal"
                :paid-deposit="paidDeposit"
                :remaining-payment="remainingPayment"
                :total-paid="totalPaid"
            />
        </div>
    </div>
</template>
