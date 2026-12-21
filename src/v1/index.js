import guidelines from "./guidelines.json" with { type: "json" };
import estree from "./hono/route/estree.json" with { type: "json" };
import layout from "./hono/route/layout.json" with { type: "json" };

export default Object.freeze({
    technology: "hono",
    guidelines: Object.freeze(guidelines),
    estree,
    layout
});
