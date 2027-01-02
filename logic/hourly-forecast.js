export default class {
    constructor(element) {
        this.element = element;
        this.weather = this.element.querySelector('.weather');
        this.weather.textContent = `${this.element.getAttribute("temperature")}°`

        this.getWeather()
    }

    async getWeather() {
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m&current=temperature_2m&timezone=auto&forecast_days=1");
        const text = await response.json();
        for (const e of document.querySelectorAll('info-forecast')) {
            console.log(e.setAttribute("temperature", e.getAttribute("hour-delay")))
        }
    }
}