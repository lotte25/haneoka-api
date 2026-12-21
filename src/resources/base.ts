import type { Client } from "openapi-fetch";
import type { paths } from "../generated/openapi";
import type { HaneokaServer, OurNotesRegion, ResourceContext } from "../types";

type OpenAPIResult<T> = 
    | { data: T; error?: undefined; response: Response }
    | { data?: undefined; error: unknown; response: Response };

export interface CallOptions {
    signal?: AbortSignal;
    headers?: Record<string, string>;
}

export abstract class BaseResource {
    protected readonly http: Client<paths>;
    protected readonly baseUrl: string;
    protected readonly defaultServer: HaneokaServer;
    protected readonly defaultRegion: OurNotesRegion;

    constructor(ctx: ResourceContext) {
        this.http = ctx.http;
        this.baseUrl = ctx.baseUrl;
        this.defaultServer = ctx.defaultServer;
        this.defaultRegion = ctx.defaultRegion;
    }

    protected unwrap<T>(result: OpenAPIResult<T>): T {
        if (result.error !== undefined || !result.response.ok) {
            throw new Error("unimplemented");
        }
        return result.data as T;
    }
}