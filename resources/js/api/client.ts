export async function apiGet<TData>(handler: () => Promise<TData>): Promise<TData> {
    return handler();
}
