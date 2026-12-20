import createClient, { type Client } from "openapi-fetch";
import type { paths } from "./generated/openapi";

export type HaneokaServer = "intl" | "jp";

export interface HaneokaConfig {
    baseUrl?: string;
    headers?: Record<string, string>;
    defaultServer?: HaneokaServer;
}

export class HaneokaClient {
    readonly http: Client<paths>;
    readonly baseUrl: string;
    readonly defaultServer: HaneokaServer;

    constructor(config: HaneokaConfig = {}) {
        this.baseUrl = (config.baseUrl ?? 'https://haneoka.org').replace(/\/+$/, '');
        this.defaultServer = config.defaultServer ?? "intl";

        this.http = createClient<paths>({
            baseUrl: this.baseUrl,
            headers: config.headers
        });
    }
}