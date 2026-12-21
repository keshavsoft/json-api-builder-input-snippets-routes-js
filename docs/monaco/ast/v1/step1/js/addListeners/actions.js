import printWithLayout from "../printWithLayout.js";

const channel = new BroadcastChannel("ks-routes-js-v1");
let context = {};

const countLines = (text) => (text === "" ? 0 : text.split(/\r?\n/).length);

const updateLeftFooter = (validityText = null) => {
    const { editors, state } = context;
    const footerEl = document.getElementById("leftEditorFooterId");
    if (!footerEl || !editors?.left) return;
    const text = editors.left.getValue();
    const modeLabel = state.activeTab === "ast" ? "AST (ESTree JSON)" : "Layout JSON";
    let status = validityText;
    if (!status) {
        try {
            JSON.parse(text);
            status = "valid JSON";
        } catch {
            status = "invalid JSON";
        }
    }
    const isOk = status === "valid JSON";
    const statusClass = isOk ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>${modeLabel}</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(text)} lines · ${text.length} chars</span><span class="${statusClass}">${status}</span></span>`;
};

const updateRightFooter = (jsText, statusText) => {
    const { state } = context;
    const footerEl = document.getElementById("rightEditorFooterId");
    if (!footerEl) return;
    const isOk = statusText === "built";
    const statusClass = isOk ? "editor-footer-status is-ok" : "editor-footer-status is-err";
    footerEl.innerHTML = `<span>JavaScript · ${state.groupLabel}</span><span class="d-inline-flex align-items-center gap-2"><span>${countLines(jsText)} lines · ${jsText.length} chars</span><span class="${statusClass}">${statusText}</span></span>`;
};

const setStatus = (text, tone = "light") => {
    const badge = document.getElementById("statusBadgeId");
    badge.textContent = text;
    badge.className = `badge rounded-pill border match-count-badge text-bg-${tone}`;
};

const saveCurrentBuffer = () => {
    const { editors, state } = context;
    if (state.activeTab === "ast") state.astText = editors.left.getValue();
    else state.layoutText = editors.left.getValue();
};

const renderButtons = () => {
    const { state } = context;
    document.getElementById("astTabButtonId").className =
        state.activeTab === "ast" ? "btn btn-primary" : "btn btn-outline-primary";
    document.getElementById("layoutTabButtonId").className =
        state.activeTab === "layout" ? "btn btn-primary" : "btn btn-outline-primary";
};

const copyWithFeedback = async (text, targetEl) => {
    await navigator.clipboard.writeText(text);
    const originalText = targetEl.textContent;
    targetEl.textContent = "Copied!";
    window.setTimeout(() => { targetEl.textContent = originalText; }, 1200);
};

export const actions = {
    setContext: (nextContext) => {
        context = nextContext;
    },

    showAstTabAction: () => {
        const { editors, state } = context;
        if (state.activeTab === "ast") return;
        saveCurrentBuffer();
        state.activeTab = "ast";
        editors.left.setValue(state.astText);
        renderButtons();
        updateLeftFooter();
    },

    showLayoutTabAction: () => {
        const { editors, state } = context;
        if (state.activeTab === "layout") return;
        saveCurrentBuffer();
        state.activeTab = "layout";
        editors.left.setValue(state.layoutText);
        renderButtons();
        updateLeftFooter();
    },

    buildJsAction: () => {
        const { editors, state } = context;
        saveCurrentBuffer();

        try {
            const ast = JSON.parse(state.astText);
            const layout = JSON.parse(state.layoutText);
            const jsCode = printWithLayout(ast, layout);
            editors.right.setLanguage("javascript");
            editors.right.setValue(jsCode);
            const payload = { type: "routes-js", ast, layout, js: jsCode };
            localStorage.setItem("ks-routes-js-v1", JSON.stringify(payload));
            channel.postMessage(payload);
            document.getElementById("selectedKeyId").textContent = `${state.groupLabel} → js`;
            const lineCount = countLines(jsCode);
            setStatus(`${lineCount} lines`, "success");
            updateLeftFooter("valid JSON");
            updateRightFooter(jsCode, "built");
        } catch (err) {
            setStatus("invalid json", "danger");
            const errorText = `// Error building JS:\n// ${err.message}`;
            editors.right.setValue(errorText);
            updateLeftFooter("invalid JSON");
            updateRightFooter(errorText, "build error");
        }
    },

    copyJsAction: (_event, matchElement) => {
        copyWithFeedback(context.editors.right.getValue(), matchElement);
    }
};

export default actions;
