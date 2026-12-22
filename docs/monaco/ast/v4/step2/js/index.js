import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";

import snippetsJson from "../../../../../json/v2/snippets.json" with { type: "json" };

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

    const proofAstText = state.proofAst ? JSON.stringify(state.proofAst, null, 2) : "// Build routes.js in Step 1 first";
    const proofLayoutText = JSON.stringify(state.proofLayout, null, 2);
    const workingAstText = state.workingAst ? JSON.stringify(state.workingAst, null, 2) : "";

    const editorInstances = await editors({ proofAstText, proofLayoutText, workingAstText });

    addListeners({ editors: editorInstances, state });
};

start().catch(console.error);
