import type { Client } from "openapi-fetch";
import type { paths } from "../generated/openapi";

export type HaneokaServer = "intl" | "jp";
export type OurNotesRegion = "jp" | "tw" | "en" | "kr";

export interface HaneokaConfig {
    baseUrl?: string;
    headers?: Record<string, string>;
    defaultServer?: HaneokaServer;
    defaultRegion?: OurNotesRegion;
}

export interface ResourceContext {
    readonly http: Client<paths>;
    readonly baseUrl: string;
    readonly defaultServer: HaneokaServer;
    readonly defaultRegion: OurNotesRegion;
}