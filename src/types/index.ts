import type { Client } from "openapi-fetch";
import type { paths } from "../generated/openapi";

export type HaneokaServer = "intl" | "jp";

export interface HaneokaConfig {
    baseUrl?: string;
    headers?: Record<string, string>;
    defaultServer?: HaneokaServer;
}

export interface ResourceContext {
    readonly http: Client<paths>;
    readonly defaultServer: HaneokaServer;
    readonly baseUrl: string;
}