import type { WAMediaUploadFunction, WAUrlInfo } from '../Types/index.js';
import type { ILogger } from './logger.js';
/**
 * Throws unless `url` is http(s) and every address its host resolves to is public.
 * Link previews fetch URLs taken from message text and from the fetched page,
 * so without this a preview can reach services on the local network.
 * @returns the first resolved address
 */
export declare const assertPublicHttpUrl: (url: string) => Promise<string>;
export type URLGenerationOptions = {
    thumbnailWidth: number;
    fetchOpts: {
        /** Timeout in ms */
        timeout: number;
        proxyUrl?: string;
        headers?: HeadersInit;
    };
    uploadImage?: WAMediaUploadFunction;
    logger?: ILogger;
};
/**
 * Given a piece of text, checks for any URL present, generates link preview for the same and returns it
 * Return undefined if the fetch failed or no URL was found
 * @param text first matched URL in text
 * @returns the URL info required to generate link preview
 */
export declare const getUrlInfo: (text: string, opts?: URLGenerationOptions) => Promise<WAUrlInfo | undefined>;
//# sourceMappingURL=link-preview.d.ts.map