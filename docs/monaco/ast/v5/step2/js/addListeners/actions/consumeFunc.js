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
    const consumeAst = snippets?.consume;

    const replacements = {
        poka: folder,
        raka: `${folder}_${selectValue}`
    };

    const blankLinesBefore = false

    if (consumeAst) {
        const insertIndexString = guidelines?.consume?.insertIndex;

        window.ks.ast.hook.hookFunc({
            baseAst, insertIndexString, blankLinesBefore,
            astToInsert: consumeAst, replacements, showLog: true
        });
    };

    return baseAst;
};

export default startFunc;