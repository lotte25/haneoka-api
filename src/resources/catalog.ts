import type { HaneokaServer } from "../types";
import { BaseResource } from "./base";

interface CatalogOptions {
    server?: HaneokaServer;
    release?: string;
    ifNoneMatch?: string;
}

interface CatalogMeta {
    etag?: string;
    releaseId?: string;
    sourceId?: string;
    notModified: boolean;
}

interface CatalogResult<T> {
    data: T | undefined;
    meta: CatalogMeta;
}

export class CatalogResource extends BaseResource {
    protected unwrapCatalog<T>(res: {
        data?: T,
        error?: unknown,
        response: Response
    }): CatalogResult<T> {
        const { data, error, response } = res;
        const etag = response.headers.get("etag") ?? undefined;
        const releaseId = response.headers.get("x-haneoka-release-id") ?? undefined;
        const sourceId = response.headers.get("x-haneoka-source-id") ?? undefined;

        if (response.status === 304) {
            return {
                data: undefined,
                meta: { etag, releaseId, sourceId, notModified: true }
            }
        }

        if (error !== undefined || !response.ok) {
            throw new Error("eh something happened. CUSTOM ERROR NOT IMPLEMENTED");
        }

        return {
            data: data as T,
            meta: { etag, releaseId, sourceId, notModified: false }
        } 
    }

    async index(resource: string, opts?: CatalogOptions) {
        const res = await this.http.GET("/api/v1/servers/{server}/{resource}", {
            params: {
                path: {
                    resource,
                    server: opts?.server ?? this.defaultServer
                },
                query: {
                    // adding a property other than a conditional one "fixes" the error, 
                    // and I'm keeping it.
                    // until I make the patch script actually
                    locale: "en",
                    ...(opts?.release ? { release: opts.release } : {})
                } 
            },
            headers: opts?.ifNoneMatch ? { "If-None-Match": opts.ifNoneMatch } : undefined
        });

        return this.unwrapCatalog(res);
    }

    async entity(resource: string, id: string, opts?: CatalogOptions) {
        const res = await this.http.GET("/api/v1/servers/{server}/{resource}/{id}", {
            params: {
                path: {
                    resource,
                    id,
                    server: opts?.server ?? this.defaultServer
                },
                query: {
                    locale: "en",
                    ...(opts?.release ? { release: opts.release } : {})
                } 
            },
            headers: opts?.ifNoneMatch ? { "If-None-Match": opts.ifNoneMatch } : undefined
        });

        return this.unwrapCatalog(res);
    }

    async batch(resource: string, ids: string[], opts?: CatalogOptions) {
        const res = await this.http.GET("/api/v1/servers/{server}/{resource}", {
            params: {
                path: {
                    resource,
                    server: opts?.server ?? this.defaultServer
                },
                query: {
                    id: ids,
                    ...(opts?.release ? { release: opts.release } : {})
                }
            },
            headers: opts?.ifNoneMatch ? { "If-None-Match": opts.ifNoneMatch } : undefined
        });

        return this.unwrapCatalog(res);
    }

    // missing: views, relations (this one is more important)
}