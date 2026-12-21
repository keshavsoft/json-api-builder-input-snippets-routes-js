import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";
import actions from "./addListeners/actions.js";

import snippetsJson from "https://keshavsoft.github.io/json-api-builder-input-snippets-routes-js/json/v1/snippets.json" with { type: "json" };

const createState = (bundle) => ({
    activeTab: "ast",
    groupLabel: bundle.technology ?? "routes.js",
    astText: JSON.stringify(bundle.estree ?? {}, null, 2),
    layoutText: JSON.stringify(bundle.layout ?? {}, null, 2)
});

const start = async () => {
    const state = createState(snippetsJson);
    const initialText = state.astText ?? "";
    const editorInstances = await editors(initialText);
    addListeners({ editors: editorInstances, state });
    actions.buildJsAction();
};

start().catch(console.error);
