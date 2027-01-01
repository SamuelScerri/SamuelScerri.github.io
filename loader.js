async function registerComponent(url, name) {
    if (customElements.get(name)) return;

    const response = await fetch(url);
    const dom = new DOMParser().parseFromString(await response.text(), "text/html")
    const template = dom.querySelector("template");
    const content = template.content;

    await registerComponents(content);

    if (customElements.get(name)) return;
    customElements.define(
        name,
        class extends HTMLElement {
            async connectedCallback() {
                this.appendChild(document.importNode(content, true));

                if (template.hasAttribute("wired")) {
                    new (await import(`./logic/${name}.js`)).default(this);
                }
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