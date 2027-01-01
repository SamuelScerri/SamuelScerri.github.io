"use strict";

async function loadForecastTemplate() {
    const response = await fetch("components/info-forecast-template.html");
    const template = new DOMParser().parseFromString(await response.text(), "text/html").querySelector('template');

    if (!customElements.get("hourly-forecast")) {
        customElements.define(
            "hourly-forecast",
            class extends HTMLElement {
                connectedCallback() {
                    if (this.dataset.loaded) return;
                    this.appendChild(document.importNode(template.content, true));
                }
            }
        );
    }
}

loadForecastTemplate();