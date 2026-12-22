import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";

import snippetsJson from "../../../../../json/v2/snippets.json" with { type: "json" };

import templatesJson from "https://keshavsoft.github.io/json-api-builder-input-templates-routes-js/json/v2/templates.json" with { type: "json" };

const createState = () => ({
    folderName: "api",
    fileName: "routes",
    flavor: "simple",
    proofAst: null,
    proofLayout: {},
    workingAst: null,
    workingLayout: {},
    snippets: snippetsJson
});

const start = async () => {
    const state = createState();
    // console.log("snippetsJson  ", snippetsJson);

    const proofAstText = JSON.stringify(templatesJson?.estree, null, 2);
    const workingAstText = JSON.stringify(templatesJson?.estree, null, 2);

    const editorInstances = await editors({ proofAstText, workingAstText });

    addListeners({ editors: editorInstances, state, snippetsJson });
};

start().catch(console.error);