import { posTicketDummy } from '@/data/posTicketDummy';
import { apiGet } from '@/api/client';
import type { PosTicketPayload } from '@/types/pos';

const wait = (milliseconds = 120): Promise<void> => new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
});

export async function fetchPosTicketBootstrap(): Promise<PosTicketPayload> {
    return apiGet(async () => {
        await wait();

        return structuredClone(posTicketDummy);
    });
}
