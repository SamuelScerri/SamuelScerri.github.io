export default class {
    constructor(element) {
        this.element = element;
        const weather = this.element.querySelector('p');
        weather.textContent = Math.round(Math.random() * 30);
    }
}