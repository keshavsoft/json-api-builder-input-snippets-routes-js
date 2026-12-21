import printWithLayout from "../../printWithLayout.js";
import { countLines, saveCurrentBuffer, setStatus, updateSourceFooter, updateGeneratedJsFooter } from "./uiStatus.js";

const channel = new BroadcastChannel("ks-routes-js-v1");

const buildJsAction = (getContext) => () => {
    const { editors, state } = getContext();
    saveCurrentBuffer(getContext);

    try {
        const ast = JSON.parse(state.astText);
        const layout = JSON.parse(state.layoutText);
        const jsCode = printWithLayout(ast, layout);
        editors.generatedJsEditor.setLanguage("javascript");
        editors.generatedJsEditor.setValue(jsCode);
        const payload = { type: "routes-js", ast, layout, js: jsCode };
        localStorage.setItem("ks-routes-js-v1", JSON.stringify(payload));
        channel.postMessage(payload);
        document.getElementById("selectedKeyId").textContent = `${state.groupLabel} → js`;
        setStatus(`${countLines(jsCode)} lines`, "success");
        updateSourceFooter(getContext, "valid JSON");
        updateGeneratedJsFooter(getContext, jsCode, "built");
    } catch (err) {
        setStatus("invalid json", "danger");
        const errorText = `// Error building JS:\n// ${err.message}`;
        editors.generatedJsEditor.setValue(errorText);
        updateSourceFooter(getContext, "invalid JSON");
        updateGeneratedJsFooter(getContext, errorText, "build error");
    }
};

export default buildJsAction;
