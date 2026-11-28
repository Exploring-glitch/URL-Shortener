import { BadRequestError } from "./errorHandler.js";

const IS_GD_ENDPOINT = "https://is.gd/create.php";
const TIMEOUT_MS = 5000;


// Returns a shorter is.gd link for our own short URL, or null when unavailable.
export const shortenWithIsGd = async (longUrl, slug = null) => {
    try {
        const params = new URLSearchParams({ format: 'json', url: longUrl });
        if (slug) params.set('shorturl', slug);
        const endpoint = `${IS_GD_ENDPOINT}?${params}`;
        const response = await fetch(endpoint, { signal: AbortSignal.timeout(TIMEOUT_MS) });

        const data = await response.json().catch(() => null);

        if (data?.errorcode === 2) {
            throw new BadRequestError('That custom slug is unavailable. Use 5-30 letters, numbers, or underscores, or choose another.');
        }

        if (!response.ok || !data || data.errorcode || typeof data.shorturl !== 'string' || !data.shorturl.startsWith("https://is.gd/")) {
            return null;
        }

        return data.shorturl;
    } catch (error) {
        if (error instanceof BadRequestError) throw error;
        console.error("is.gd shortening failed:", error.message);
        return null;
    }
}
