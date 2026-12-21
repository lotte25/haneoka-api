import createClient, { type Client } from "openapi-fetch";
import type { paths } from "./generated/openapi";
import type { HaneokaConfig, HaneokaServer } from "./types";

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