import editors from "./editors/index.js";
// import addListeners from "./addListeners/index.js";
// import actions from "./addListeners/actions.js";

// import snippetsJson from "https://keshavsoft.github.io/json-api-builder-input-snippets-routes-js/json/v1/snippets.json" with { type: "json" };

import templatesJson from "https://keshavsoft.github.io/json-api-builder-input-templates-routes-js/json/v2/templates.json" with { type: "json" };

const start = async () => {
    const editorInstances = await editors(templatesJson);
    // addListeners({ editors: editorInstances, state });
    // actions.buildJsAction();
};

start().catch(console.error);