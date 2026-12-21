import createClient, { type Client } from "openapi-fetch";
import type { paths } from "./generated/openapi";
import type { HaneokaConfig, HaneokaServer, OurNotesRegion } from "./types";

import { EventResource } from "./resources/event";
import { CatalogResource } from "./resources/catalog";

export class HaneokaClient {
    readonly http: Client<paths>;
    readonly baseUrl: string;
    readonly defaultServer: HaneokaServer;
    readonly defaultRegion: OurNotesRegion;

    readonly events: EventResource;
    readonly catalog: CatalogResource;

    constructor(config: HaneokaConfig = {}) {
        this.baseUrl = (config.baseUrl ?? 'https://haneoka.org').replace(/\/+$/, '');
        this.defaultServer = config.defaultServer ?? "intl";
        this.defaultRegion = config.defaultRegion ?? "en";

        this.http = createClient<paths>({
            baseUrl: this.baseUrl,
            headers: config.headers
        });

        const ctx = {
            http: this.http,
            baseUrl: this.baseUrl,
            defaultServer: this.defaultServer,
            defaultRegion: this.defaultRegion
        };

        this.events = new EventResource(ctx);
        this.catalog = new CatalogResource(ctx);
    }
}