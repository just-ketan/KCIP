export const API_BASE = import.meta.env.VITE_API_BASE;

export async function api(path: string, options?: RequestInit) {
    const response = await fetch(`${API_BASE}${path}`, options);

    if (!response.ok) {
        throw new Error(await response.text());
    }

    return response.json();
}