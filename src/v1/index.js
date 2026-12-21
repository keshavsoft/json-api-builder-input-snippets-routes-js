import guidelines from "./guidelines.json" with { type: "json" };
import estree from "./hono/route/estree.json" with { type: "json" };
import layout from "./hono/route/layout.json" with { type: "json" };
import routesImportSimple from "./hono/routes/import/simple.estree.json" with { type: "json" };
import routesConsumeSimple from "./hono/routes/consume/simple.estree.json" with { type: "json" };
import endpointsImportSimple from "./hono/endpoints/import/simple.estree.json" with { type: "json" };
import endpointsConsumeSimple from "./hono/endpoints/consume/simple.estree.json" with { type: "json" };

export default Object.freeze({
    technology: "hono",
    guidelines: Object.freeze(guidelines),
    estree,
    layout,
    routes: Object.freeze({
        import: Object.freeze({
            simple: routesImportSimple
        }),
        consume: Object.freeze({
            simple: routesConsumeSimple
        })
    }),
    endpoints: Object.freeze({
        import: Object.freeze({
            simple: endpointsImportSimple
        }),
        consume: Object.freeze({
            simple: endpointsConsumeSimple
        })
    })
});
