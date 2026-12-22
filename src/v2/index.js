import guidelines from "./guidelines.json" with { type: "json" };
import importEstree from "./hono/import.estree.json" with { type: "json" };
import consumeEstree from "./hono/consume.estree.json" with { type: "json" };

export default Object.freeze({
    technology: "hono",
    guidelines: Object.freeze(guidelines),
    import: Object.freeze(importEstree),
    consume: Object.freeze(consumeEstree)
});
