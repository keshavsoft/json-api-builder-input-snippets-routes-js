import printWithLayout from "../../printWithLayout.js";

const generateRightJsAction = (getContext) => () => {
    const { editors, state, snippetsJson } = getContext();
    try {
        console.log("snippetsJson : ", snippetsJson);
        const currentEditorValue = editors.workingAstEditor.getValue();
        console.log("currentEditorValue : ", currentEditorValue);


        const currentAst = JSON.parse(currentEditorValue);
        const jsCode = printWithLayout(currentAst);
        console.log("snippetsJson : ", snippetsJson, jsCode, currentEditorValue);


        editors.renderedJsEditor.setValue(jsCode);

    } catch (err) {
    }
};

export default generateRightJsAction;
