let jFLocalfolderNameInputId = () => {
    let jVarLocalfolderNameInputId = 'folderNameInputId'
    let jVarLocalHtmlId = document.getElementById(jVarLocalfolderNameInputId);

    if (jVarLocalHtmlId === null === false) {
        return jVarLocalHtmlId.value.trim();
    };
};

let jFLocalfileNameSelectId = () => {
    let jVarLocalfileNameSelectId = 'fileNameSelectId'
    let jVarLocalHtmlId = document.getElementById(jVarLocalfileNameSelectId);

    if (jVarLocalHtmlId === null === false) {
        return jVarLocalHtmlId.value.trim();
    };
};

let getSelectText = () => {
    let jVarLocalfileNameSelectId = 'fileNameSelectId'
    let jVarLocalHtmlId = document.getElementById(jVarLocalfileNameSelectId);

    if (jVarLocalHtmlId === null === false) {

        const selectedOption = jVarLocalHtmlId.options[jVarLocalHtmlId.selectedIndex];

        return selectedOption.text;
    };
};

const startFunc = (baseAst, snippets) => {
    const folder = jFLocalfolderNameInputId();
    const selectValue = jFLocalfileNameSelectId();
    const selectText = getSelectText();

    const guidelines = snippets?.guidelines ?? {};
    const importAst = snippets?.import;

    const replacements = {
        poka: `${folder}_${selectValue}`,
        raka: `./${folder}/${selectText}`
    };

    const blankLinesBefore = false

    if (importAst) {
        const insertIndexString = guidelines?.import?.insertIndex;

        window.ks.ast.hook.hookFunc({
            baseAst, insertIndexString, blankLinesBefore,
            astToInsert: importAst, replacements, showLog: true
        });
    };

    return baseAst;
};

export default startFunc;