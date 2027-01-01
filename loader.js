async function registerComponent(url, name) {
    if (customElements.get(name)) return;

    const response = await fetch(url);
    const template = new DOMParser().parseFromString(await response.text(), "text/html").querySelector("template").content;
    await registerComponents(template);

    if (customElements.get(name)) return;
    customElements.define(
        name,
        class extends HTMLElement {
            connectedCallback() {
                this.appendChild(document.importNode(template, true));
            }
        }
    );
}

async function registerComponents(root) {
    for (const el of root.querySelectorAll("*")) {
        if (el.localName.includes("-") && !customElements.get(el.localName)) {
            await registerComponent(`components/${el.localName}.html`, el.localName);
        }
    }
}

registerComponents(document)