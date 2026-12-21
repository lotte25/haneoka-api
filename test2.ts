// Gets the full event entity using its ID

import { HaneokaClient } from "./src";

const client = new HaneokaClient({
    defaultRegion: "en",
    defaultServer: "intl",
    headers: {
        "User-Agent": "HaneokaLib/1.0.0"
    }
});

const currentEvent = await client.events.current("en");

console.log(`Event ID: ${currentEvent?.event?.id}`);

// entities and indexes are missing types
// should i do something about that? i think it will be hard...
const eventInfo = await client.catalog.entity("events", currentEvent?.event?.id!);
const data = eventInfo.data;

await Bun.write("event.json", JSON.stringify(data, null, 2));