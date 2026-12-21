import { HaneokaClient } from "./src";

const client = new HaneokaClient({
    defaultRegion: "en",
    defaultServer: "intl",
    headers: {
        "User-Agent": "HaneokaLib/1.0.0"
    }
});

switch (Bun.argv[2]) {
    case "current":
        const currentEvent = await client.events.current("en");
        console.log(JSON.stringify(currentEvent, null, 2));
        break;
    case "index":
        const eventsIndex = await client.catalog.index("events");
        console.log(JSON.stringify(eventsIndex, null, 2));
        break;
}