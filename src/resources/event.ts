import type { OurNotesRegion } from "../types";
import { BaseResource, type CallOptions } from "./base";

export class EventResource extends BaseResource {
    async current(region?: OurNotesRegion, opts?: CallOptions) {
        const res = await this.http.GET('/api/v2/game/records/{region}/events/current', {
            params: { path: { region: region ?? this.defaultRegion } },
            signal: opts?.signal,
            headers: opts?.headers,
        });
        return this.unwrap(res);
    }
}