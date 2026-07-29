import { createRouter, createWebHistory } from 'vue-router';

const routes = [
    {
        path: '/',
        component: () => import('@/layouts/PosLayout.vue'),
        children: [
            {
                path: '',
                redirect: { name: 'dashboard' },
            },
            {
                path: 'dashboard',
                name: 'dashboard',
                component: () => import('@/pages/dashboard/index.vue'),
            },
            {
                path: 'pos-ticket',
                name: 'pos-ticket',
                component: () => import('@/pages/pos-ticket/index.vue'),
            },
            {
                path: 'add-ons-extra',
                name: 'add-ons-extra',
                component: () => import('@/pages/add-ons-extra/index.vue'),
            },
            {
                path: 'booking-check-in',
                name: 'booking-check-in',
                component: () => import('@/pages/booking-check-in/index.vue'),
            },
            {
                path: 'refund',
                name: 'refund',
                component: () => import('@/pages/refund/index.vue'),
            },
            {
                path: 'finance',
                name: 'finance',
                component: () => import('@/pages/finance/index.vue'),
            },
            {
                path: 'analytics',
                name: 'analytics',
                component: () => import('@/pages/analytics/index.vue'),
            },
            {
                path: 'master-pricing',
                name: 'master-pricing',
                component: () => import('@/pages/master-pricing/index.vue'),
            },
            {
                path: 'users',
                name: 'users',
                component: () => import('@/pages/users/index.vue'),
            },
            {
                path: 'transaction-categories',
                name: 'transaction-categories',
                component: () => import('@/pages/transaction-categories/index.vue'),
            },
        ],
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/pages/NotFound.vue'),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
