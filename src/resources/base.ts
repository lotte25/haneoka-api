import type { Client } from "openapi-fetch";
import type { paths } from "../generated/openapi";
import type { HaneokaServer, ResourceContext } from "../types";

type OpenAPIResult<T> = 
    | { data: T; error?: undefined; response: Response }
    | { data?: undefined; error: unknown; response: Response };

export interface CallOptions {
    server?: HaneokaServer;
    signal?: AbortSignal;
    headers?: Record<string, string>;
}

export abstract class BaseResource {
    protected readonly http: Client<paths>;
    protected readonly defaultServer: HaneokaServer;
    protected readonly baseUrl: string;

    constructor(ctx: ResourceContext) {
        this.http = ctx.http;
        this.defaultServer = ctx.defaultServer;
        this.baseUrl = ctx.baseUrl;
    }

    protected unwrap<T>(result: OpenAPIResult<T>): T {
        if (result.error !== undefined || !result.response.ok) {
            throw new Error("unimplemented");
        }
        return result.data as T;
    }
}