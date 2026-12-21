import { HaneokaClient } from "./src";


const client = new HaneokaClient({
    defaultRegion: "en",
    defaultServer: "intl",
    headers: {
        "User-Agent": "HaneokaLib/1.0.0"
    }
});

const currentEvent = await client.events.current("en");
console.log(JSON.stringify(currentEvent, null, 2));