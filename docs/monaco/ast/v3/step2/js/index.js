import editors from "./editors/index.js";
import addListeners from "./addListeners/index.js";

import snippetsJson from "../../../../../json/v1/snippets.json" with { type: "json" };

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

    try {
        const saved = JSON.parse(localStorage.getItem("ks-routes-js-v1") || "null");
        if (saved?.ast) {
            state.proofAst = saved.ast;
            state.proofLayout = saved.layout ?? {};
            state.workingAst = structuredClone(saved.ast);
            state.workingLayout = structuredClone(saved.layout ?? {});
        }
    } catch {
        // ignore storage errors
    }

    const proofAstText = state.proofAst ? JSON.stringify(state.proofAst, null, 2) : "// Build routes.js in Step 1 first";
    const proofLayoutText = JSON.stringify(state.proofLayout, null, 2);
    const workingAstText = state.workingAst ? JSON.stringify(state.workingAst, null, 2) : "";

    const editorInstances = await editors({ proofAstText, proofLayoutText, workingAstText });
    addListeners({ editors: editorInstances, state });

    const channel = new BroadcastChannel("ks-routes-js-v1");
    channel.onmessage = (event) => {
        const { type, ast, layout } = event.data ?? {};
        if (type !== "routes-js" || !ast) return;
        state.proofAst = ast;
        state.proofLayout = layout ?? {};
        state.workingAst = structuredClone(ast);
        state.workingLayout = structuredClone(layout ?? {});

        editorInstances.proofAstEditor.setValue(JSON.stringify(ast, null, 2));
        editorInstances.proofLayoutEditor.setValue(JSON.stringify(layout ?? {}, null, 2));
        editorInstances.workingAstEditor.setValue(JSON.stringify(ast, null, 2));
        editorInstances.renderedJsEditor.setValue("");
    };
};

start().catch(console.error);
