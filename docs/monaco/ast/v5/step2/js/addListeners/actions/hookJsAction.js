import { updateWorkingAstFooter } from "./uiStatus.js";
import consumeFunc from "./consumeFunc.js";
import importFunc from "./importFunc.js";

const importFunc1 = (baseAst, baseLayout, state) => {
    const target = state.fileName;
    const folder = (state.folderName || "api").trim() || "api";
    const fileExtName = target === "endpoints" ? "endPoints.js" : "routes.js";
    const suffix = target === "endpoints" ? "EndPoints" : "Routes";
    const localName = `${folder.replace(/[^a-zA-Z0-9_$]/g, "")}${suffix}`;
    const importPath = `./${folder}/${fileExtName}`;

    const guidelines = state.snippets?.guidelines ?? {};
    const importAst = state?.snippets?.import;

    const replacements = {
        poka: localName,
        raka: importPath
    };

    const body = [...(baseAst.body ?? [])];
    const blankLinesBefore = [...(baseLayout?.blankLinesBefore ?? body.map(() => 0))];

    if (importAst) {
        const insertIndexString = guidelines?.import?.insertIndex;

        window.ks.ast.hook.hookFunc({
            baseAst, insertIndexString, blankLinesBefore,
            astToInsert: importAst, replacements, showLog: true
        });
    };

    return baseAst;
};

const hookJsAction = (getContext) => () => {
    const { editors, state } = getContext();
    try {
        const currentAst = JSON.parse(editors.workingAstEditor.getValue());
        const afterHook = importFunc(currentAst, state.snippets);
        const afterConsume = consumeFunc(afterHook, state.snippets);

        const astText = JSON.stringify(afterConsume, null, 2);

        editors.workingAstEditor.setValue(astText);
    } catch (err) {
        updateWorkingAstFooter(editors.workingAstEditor.getValue(), `error: ${err.message}`);
    }
};

export default hookJsAction;
