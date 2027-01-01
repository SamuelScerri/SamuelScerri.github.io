"use strict";

async function registerComponent(url, name) {
    if (!customElements.get(name)) {
        const response = await fetch(url);
        const template = new DOMParser().parseFromString(await response.text(), "text/html").querySelector('template');

        customElements.define(
            name,
            class extends HTMLElement {
                connectedCallback() {
                    if (this.dataset.loaded) return;
                    this.appendChild(document.importNode(template.content, true));
                }
            }
        );
    }
}

registerComponent("components/info-forecast-template.html", "hourly-forecast");
registerComponent("components/weather-template.html", "weather-template");