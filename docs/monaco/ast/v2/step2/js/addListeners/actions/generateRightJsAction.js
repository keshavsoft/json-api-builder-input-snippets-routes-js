import printWithLayout from "../../printWithLayout.js";
import { countLines, setStatus, updateRightJsFooter } from "./uiStatus.js";

const generateRightJsAction = (getContext) => () => {
    const { editors, state } = getContext();
    try {
        const currentAst = JSON.parse(editors.rightAst.getValue());
        const jsCode = printWithLayout(currentAst, state.rightLayout ?? {});
        editors.rightJs.setValue(jsCode);
        setStatus(`${countLines(jsCode)} lines`, "success");
        updateRightJsFooter(jsCode, "built");
    } catch (err) {
        setStatus("error", "danger");
        editors.rightJs.setValue(`// Error generating JS:\n// ${err.message}`);
        updateRightJsFooter("", "error");
    }
};

export default generateRightJsAction;
