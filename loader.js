async function registerComponent(url, name) {
    if (customElements.get(name)) return;

    const response = await fetch(url);
    const dom = new DOMParser().parseFromString(await response.text(), "text/html")
    const template = dom.querySelector("template").content;

    let Logic;

    try {
        const module = await import(`./logic/${name}.js`);
        Logic = module.default;
    } catch (error) {
        console.warn(`No logic module found for ${name}.`);
    }

    await registerComponents(template);

    if (customElements.get(name)) return;
    customElements.define(
        name,
        class extends HTMLElement {
            connectedCallback() {
                this.appendChild(document.importNode(template, true));
                if (Logic) {
                    this.logic = new Logic(this);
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